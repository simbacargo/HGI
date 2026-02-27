from django.db import models
class YouthMembers(models.Model):
    name = models.CharField(max_length=100)
    age = models.IntegerField()
    sex = models.CharField(max_length=10)
    occupation = models.CharField(max_length=100) 
    income_per_day = models.FloatField()
    income_per_month = models.FloatField()
    living_location = models.CharField(max_length=100)
    owning_property = models.BooleanField(default=False)
    property_type = models.CharField(max_length=100, blank=True, null=True) # This field can specify the type of property owned, if any, which may indicate the level of wealth or resources available to the individual.
    can_afford_meal = models.BooleanField(default=False)
    can_afford_healthcare = models.BooleanField(default=False)
    marital_status = models.CharField(max_length=20)
    education_level = models.CharField(max_length=100)
    has_dependents = models.BooleanField(default=False)
    number_of_dependents = models.IntegerField(default=0)
    phone_number = models.CharField(max_length=20, blank=True, null=True)
    

    def __str__(self):
        return self.name