export default function validateGallery(form) {

    const errors = {};

    if (!form.title.trim()) {

        errors.title = "Title is required";

    }

    if (!form.category) {

        errors.category = "Category is required";

    }

    if (!form.mediaType) {

        errors.mediaType = "Media type is required";

    }

    if (!form.media) {

        errors.media = "Please select a file.";

    }

    return errors;

}