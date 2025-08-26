/* Form configuration */

export const FORM_CONFIG = {
  maxFileSize: 10485760, // 10 MB
  supportedFileTypes: ['application/pdf', 'image/jpeg', 'image/png', 'video/mp4'],
  fieldLengthLimits: {
    name: 100,
    description: 500
  },
  validationMessages: {
    required: 'This field is required.',
    invalidEmail: 'Please enter a valid email address.',
    maxFileSize: 'File size should not exceed 10 MB.',
    unsupportedFileType: 'Unsupported file type.'
  }
};
