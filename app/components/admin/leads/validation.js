export default function validateLead(form) {

    const errors = {};

    if (!form.companyName.trim()) {

        errors.companyName = "Company name is required";

    }

    if (!form.contactPerson?.trim()) {
        errors.contactPerson = "Contact Person is required";
    }

    if (!form.phone.trim()) {

        errors.phone = "Phone number is required";

    }

    if (!form.service.trim()) {

        errors.service = "Please select a service";

    }

    if (form.email) {

        const emailRegex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(form.email)) {

            errors.email = "Invalid email";

        }

    }

    return errors;

}