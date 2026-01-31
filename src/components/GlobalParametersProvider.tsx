import { useEffect } from 'react';
import { useGlobalParameters } from '@/hooks/useGlobalParameters';

interface GlobalParametersProviderProps {
  children: React.ReactNode;
}

export const GlobalParametersProvider = ({ children }: GlobalParametersProviderProps) => {
  const { getGlobalParameters, parameters } = useGlobalParameters();

  useEffect(() => {
    // Load global parameters on app start
    if (!parameters) {
      getGlobalParameters();
    }
  }, []);

  return <>{children}</>;
};