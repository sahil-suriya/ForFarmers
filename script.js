document.addEventListener('DOMContentLoaded', () => {
    const sellForm = document.getElementById('sell-crop-form');
    if (sellForm) {
        const cropImageInput = document.getElementById('crop-image');
        const imagePreview = document.getElementById('image-preview');
        const uploadLabel = document.querySelector('.image-upload-label');

        cropImageInput.addEventListener('change', function () {
            const file = this.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function (e) {
                    imagePreview.innerHTML = `<img src="${e.target.result}" alt="Crop Preview">`;
                    imagePreview.style.display = 'block';
                    uploadLabel.querySelector('span').textContent = 'Image Uploaded';
                    uploadLabel.querySelector('.file-info').textContent = file.name;
                }
                reader.readAsDataURL(file);
            }
        });


        sellForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const formData = new FormData(sellForm);
            const data = Object.fromEntries(formData.entries());
            console.log('Form Data Submitted:', data);

            const submitBtn = sellForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;

            submitBtn.disabled = true;
            submitBtn.textContent = 'Listing Posted Successfully!';
            submitBtn.style.backgroundColor = '#4c8a41';

            setTimeout(() => {
                sellForm.reset();
                imagePreview.style.display = 'none';
                uploadLabel.querySelector('span').textContent = 'Click to upload clear image';
                uploadLabel.querySelector('.file-info').textContent = '(PNG, JPG up to 10MB)';
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
                submitBtn.style.backgroundColor = '';
            }, 3000);
        });
    }
});