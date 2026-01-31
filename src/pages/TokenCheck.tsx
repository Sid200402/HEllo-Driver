import { useEffect, useState } from "react";
import { STORAGE_KEYS } from "@/lib/api/constants";

const TokenCheck = () => {
  const [tokenInfo, setTokenInfo] = useState<any>({});

  useEffect(() => {
    const token = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
    const userData = localStorage.getItem(STORAGE_KEYS.USER_DATA);
    
    setTokenInfo({
      hasToken: !!token,
      token: token ? token.substring(0, 20) + '...' : 'No token',
      userData: userData ? JSON.parse(userData) : 'No user data',
      fullToken: token
    });
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Token Status</h2>
      <div className="space-y-2">
        <p><strong>Has Token:</strong> {tokenInfo.hasToken ? 'Yes' : 'No'}</p>
        <p><strong>Token Preview:</strong> {tokenInfo.token}</p>
        <p><strong>User Data:</strong> {JSON.stringify(tokenInfo.userData, null, 2)}</p>
      </div>
      
      {!tokenInfo.hasToken && (
        <div className="mt-4 p-4 bg-red-100 text-red-700 rounded">
          <p>No access token found. Please login first at <a href="/login" className="underline">/login</a></p>
        </div>
      )}
    </div>
  );
};

export default TokenCheck;