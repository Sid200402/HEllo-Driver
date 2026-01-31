import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../store';
import * as emailThunks from '../store/slices/email/thunks';
import { clearError } from '../store/slices/email';
import { UpdateEmailConfigDto, UpdateEmailTemplateDto } from '../store/slices/email/types';

export const useEmail = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { config, templates, loading, error, pagination } = useSelector(
    (state: RootState) => state.email
  );

  const getEmailConfig = () => {
    return dispatch(emailThunks.fetchEmailConfig());
  };

  const updateConfig = async (data: UpdateEmailConfigDto) => {
    try {
      const result = await dispatch(emailThunks.updateEmailConfig(data));
      if (emailThunks.updateEmailConfig.fulfilled.match(result)) {
        await dispatch(emailThunks.fetchEmailConfig());
        return result;
      } else {
        throw new Error(error || 'Update failed');
      }
    } catch (error) {
      throw error;
    }
  };

  const sendTestEmail = (testEmail: string) => {
    return dispatch(emailThunks.sendTestEmail(testEmail));
  };

  const sendTemplateTest = (templateId: string, testEmail: string) => {
    return dispatch(emailThunks.sendTemplateTest({ templateId, testEmail }));
  };

  const getEmailTemplates = (params?: any) => {
    return dispatch(emailThunks.fetchEmailTemplates(params));
  };

  const updateTemplate = (id: string, data: UpdateEmailTemplateDto) => {
    return dispatch(emailThunks.updateEmailTemplate({ id, data }));
  };

  const clearEmailError = () => {
    dispatch(clearError());
  };

  return {
    config,
    templates,
    loading,
    error,
    pagination,
    getEmailConfig,
    updateConfig,
    sendTestEmail,
    sendTemplateTest,
    getEmailTemplates,
    updateTemplate,
    clearEmailError,
  };
};