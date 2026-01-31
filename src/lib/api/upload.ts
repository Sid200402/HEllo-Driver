import axiosInstance from "./axios";

export const uploadFile = async (file: File): Promise<{ fileName: string; url: string }> => {
  console.log('Uploading file:', file.name, file.size, file.type);
  const formData = new FormData();
  formData.append('file', file);

  const response = await axiosInstance.post('/uploads/file', formData);
  console.log('Upload response:', response.data);

  // Handle nested response structure
  const uploadData = response.data.data?.data || response.data.data;
  
  if (!uploadData) {
    throw new Error('Upload failed - no data returned');
  }

  return {
    fileName: uploadData.fileName,
    url: uploadData.url,
  };
};