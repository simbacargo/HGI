from django import forms
from .models import YouthMembers

class YouthMemberForm(forms.ModelForm):
    class Meta:
        model = YouthMembers
        fields = '__all__'
        # Optional: Add Bootstrap classes for styling
        widgets = {
            field: forms.TextInput(attrs={'class': 'form-control'}) 
            for field in ['name', 'occupation', 'living_location']
        }

from django.shortcuts import render, get_object_or_404, redirect
from .models import YouthMembers
#from .forms import YouthMemberForm

# LIST ALL MEMBERS
def member_list(request):
    members = YouthMembers.objects.all()
    return render(request, 'members/list.html', {'members': members})

# CREATE NEW MEMBER
def member_create(request):
    form = YouthMemberForm(request.POST or None)
    if form.is_valid():
        form.save()
        return redirect('member_list')
    return render(request, 'members/form.html', {'form': form, 'title': 'Add Member'})

# UPDATE MEMBER
def member_update(request, pk):
    member = get_object_or_404(YouthMembers, pk=pk)
    form = YouthMemberForm(request.POST or None, instance=member)
    if form.is_valid():
        form.save()
        return redirect('member_list')
    return render(request, 'members/form.html', {'form': form, 'title': 'Edit Member'})

# DELETE MEMBER
def member_delete(request, pk):
    member = get_object_or_404(YouthMembers, pk=pk)
    if request.method == 'POST':
        member.delete()
        return redirect('member_list')
    return render(request, 'members/confirm_delete.html', {'member': member})
