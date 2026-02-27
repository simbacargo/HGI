import {
  AlertCircle,
  Briefcase,
  ChevronDown,
  DollarSign,
  GraduationCap,
  Heart,
  Phone, UserPlus,
  Users
} from 'lucide-react-native';
import { House } from 'lucide-react-native/icons';
import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

const API_URL = "http://192.168.1.191:8080/youth_member_list/";

// --- MOVE SUB-COMPONENTS OUTSIDE TO PREVENT KEYBOARD CLOSING ---

const FormField = ({ label, name, icon: Icon, isPicker, value, error, onOpenPicker, onChange, ...props }) => (
  <View style={styles.inputWrapper}>
    <Text style={styles.inputLabel}>{label}</Text>
    <TouchableOpacity 
      activeOpacity={isPicker ? 0.7 : 1}
      onPress={() => isPicker && onOpenPicker(name)}
      style={[
        styles.inputContainer, 
        error && styles.inputError,
        isPicker && { paddingRight: 15 }
      ]}
    >
      <Icon size={18} color={error ? "#EF4444" : "#6366F1"} style={styles.inputIcon} />
      {isPicker ? (
        <View style={styles.pickerTextContainer}>
          <Text style={[styles.input, !value && { color: '#94A3B8' }]}>
            {value || `Select ${label}`}
          </Text>
          <ChevronDown size={18} color="#94A3B8" />
        </View>
      ) : (
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={(val) => onChange(name, val)}
          placeholderTextColor="#94A3B8"
          {...props}
        />
      )}
    </TouchableOpacity>
    {error && (
      <View style={styles.errorTextRow}>
        <AlertCircle size={12} color="#EF4444" />
        <Text style={styles.errorText}>{Array.isArray(error) ? error[0] : error}</Text>
      </View>
    )}
  </View>
);

const CreateMemberScreen = ({ navigation }) => {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState({ visible: false, message: '', type: 'error' });
  const [pickerConfig, setPickerConfig] = useState({ visible: false, options: [], field: '' });

  const [form, setForm] = useState({
    name: '', age: '', phone_number: '', living_location: '',
    sex: '', occupation: '', income_per_month: '',
    marital_status: '', education_level: '', income_per_day: '',
    can_afford_meal: true, can_afford_healthcare: true,
  });

  const options = {
    sex: ['Male', 'Female', 'Other'],
    marital_status: ['Single', 'Married', 'Divorced', 'Widowed'],
    education_level: ['None', 'Primary', 'Secondary', 'Tertiary', 'University'],
  };

  const showToast = (message, type = 'error') => {
    setToast({ visible: true, message, type });
    setTimeout(() => setToast({ visible: false, message: '', type: 'error' }), 3000);
  };

  const handleInputChange = useCallback((name, value) => {
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => {
        const newErrs = { ...prev };
        delete newErrs[name];
        return newErrs;
      });
    }
  }, [errors]);

  const validate = () => {
    let newErrors = {};
    const required = ['name', 'age', 'phone_number', 'sex', 'occupation', 'income_per_month', 'marital_status', 'education_level'];
    
    required.forEach(field => {
      if (!form[field] || form[field].toString().trim() === '') {
        newErrors[field] = 'Required';
      }
    });

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      showToast("Please fix the highlighted fields");
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    setLoading(true);
    try {
      const payload = {
        ...form,
        age: parseInt(form.age),
        income_per_month: parseFloat(form.income_per_month),
        income_per_day: parseFloat(form.income_per_day) || 0,
      };

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.ok) {
        showToast("Profile saved successfully!", "success");
        setTimeout(() => navigation.goBack(), 1500);
      } else {
        setErrors(result);
        showToast("Server rejected the data");
      }
    } catch (err) {
      showToast("Connection failed. Is the server running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"} 
      style={{ flex: 1 }}
    >
      {/* Custom Toast Notification */}
      {toast.visible && (
        <View style={[styles.toast, toast.type === 'success' ? styles.toastSuccess : styles.toastError]}>
          <Text style={styles.toastText}>{toast.message}</Text>
        </View>
      )}

      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <View style={styles.headerArea}>
          <UserPlus color="#4F46E5" size={32} />
          <Text style={styles.title}>New Registration</Text>
        </View>

        <View style={styles.card}>
          <FormField label="Full Name" name="name" icon={UserPlus} value={form.name} error={errors.name} onChange={handleInputChange} />
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <View style={{ flex: 1 }}>
                <FormField label="Age" name="age" icon={UserPlus} keyboardType="numeric" value={form.age} error={errors.age} onChange={handleInputChange} />
            </View>
            <View style={{ flex: 1 }}>
                <FormField label="Sex" name="sex" icon={Users} isPicker value={form.sex} error={errors.sex} onOpenPicker={(f) => setPickerConfig({ visible: true, options: options[f], field: f })} />
            </View>
          </View>
          <FormField label="Phone" name="phone_number" icon={Phone} keyboardType="phone-pad" value={form.phone_number} error={errors.phone_number} onChange={handleInputChange} />
          <FormField label="Marital Status" name="marital_status" icon={Heart} isPicker value={form.marital_status} error={errors.marital_status} onOpenPicker={(f) => setPickerConfig({ visible: true, options: options[f], field: f })} />
        </View>

        <View style={styles.card}>
          <FormField label="Living Location" name="living_location" icon={House} keyboardType="numeric" onChange={handleInputChange} />
          <FormField label="Occupation" name="occupation" icon={Briefcase} value={form.occupation} error={errors.occupation} onChange={handleInputChange} />
          <FormField label="Education" name="education_level" icon={GraduationCap} isPicker value={form.education_level} error={errors.education_level} onOpenPicker={(f) => setPickerConfig({ visible: true, options: options[f], field: f })} />
          <FormField label="Monthly Income" name="income_per_month" icon={DollarSign} keyboardType="numeric" value={form.income_per_month} error={errors.income_per_month} onChange={handleInputChange} />
        </View>

        <TouchableOpacity style={[styles.submitButton, loading && styles.disabledButton]} onPress={handleSubmit} disabled={loading}>
          {loading ? <ActivityIndicator color="#FFF" /> : <Text style={styles.submitButtonText}>Register Member</Text>}
        </TouchableOpacity>
      </ScrollView>

      {/* Picker Modal */}
      <Modal visible={pickerConfig.visible} transparent animationType="slide">
        <TouchableOpacity style={styles.modalOverlay} onPress={() => setPickerConfig({ ...pickerConfig, visible: false })}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Select {pickerConfig.field?.replace('_', ' ')}</Text>
            {pickerConfig.options.map((item) => (
              <TouchableOpacity 
                key={item} 
                style={styles.modalOption} 
                onPress={() => {
                  handleInputChange(pickerConfig.field, item);
                  setPickerConfig({ ...pickerConfig, visible: false });
                }}
              >
                <Text style={styles.modalOptionText}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  content: { padding: 20 },
  headerArea: { alignItems: 'center', marginVertical: 20 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#1E293B' },
  card: { backgroundColor: '#FFF', borderRadius: 16, padding: 16, marginBottom: 15, elevation: 2 },
  inputWrapper: { marginBottom: 14 },
  inputLabel: { fontSize: 13, fontWeight: '600', color: '#64748B', marginBottom: 6 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F1F5F9', borderRadius: 10, paddingHorizontal: 12, height: 48, borderWidth: 1, borderColor: 'transparent' },
  inputError: { borderColor: '#EF4444', backgroundColor: '#FEF2F2' },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, color: '#1E293B', fontSize: 15 },
  pickerTextContainer: { flex: 1, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  errorTextRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4, marginLeft: 4 },
  errorText: { color: '#EF4444', fontSize: 11, fontWeight: '500' },
  submitButton: { backgroundColor: '#4F46E5', height: 54, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginTop: 10 },
  submitButtonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#FFF', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, paddingBottom: 40 },
  modalTitle: { fontSize: 18, fontWeight: 'bold', textAlign: 'center', marginBottom: 15, textTransform: 'capitalize' },
  modalOption: { padding: 18, borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
  modalOptionText: { fontSize: 16, color: '#334155', textAlign: 'center' },
  toast: { position: 'absolute', top: 50, left: 20, right: 20, padding: 15, borderRadius: 10, zIndex: 100, elevation: 5, flexDirection: 'row', justifyContent: 'center' },
  toastError: { backgroundColor: '#EF4444' },
  toastSuccess: { backgroundColor: '#10B981' },
  toastText: { color: '#FFF', fontWeight: 'bold' }
});

export default CreateMemberScreen;