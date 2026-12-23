from django import forms
from django.contrib.auth.forms import AuthenticationForm
from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password


class REG_FORM(forms.ModelForm):
    email = forms.EmailField()          
    password1 = forms.CharField()
    password2 = forms.CharField()

    class Meta:
        model = User
        fields = ["username", "email"]  

    def clean(self):
        data = super().clean()
        p1, p2 = data.get("password1"), data.get("password2")
        if p1 and p2 and p1 != p2:
            self.add_error("password2", "Passwords do not match.")
        elif p1:
            try:
                validate_password(p1)
            except forms.ValidationError as e:
                self.add_error("password1", e)
        return data

    def save(self, commit=True):
        user = super().save(commit=False)
        user.set_password(self.cleaned_data["password1"])
        if commit:
            user.save()
        return user


# Login only checks a user, so it isn't a ModelForm
LOGIN_FORM = AuthenticationForm