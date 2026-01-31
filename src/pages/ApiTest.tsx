import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BASE_URL } from "@/lib/api/constants";
import axiosInstance from "@/lib/api/axios";

const ApiTest = () => {
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const testEndpoints = [
    { name: "Health Check", url: "/health", method: "GET" },
    { name: "Dashboard Overview", url: "/dashboard/overview", method: "GET" },
    { name: "Settings", url: "/settings", method: "GET" },
  ];

  const testApi = async (endpoint: any) => {
    setLoading(true);
    const startTime = Date.now();
    
    try {
      const response = await axiosInstance.get(endpoint.url);
      const endTime = Date.now();
      
      setResults(prev => [...prev, {
        ...endpoint,
        status: "success",
        statusCode: response.status,
        responseTime: endTime - startTime,
        data: response.data,
        timestamp: new Date().toLocaleTimeString()
      }]);
    } catch (error: any) {
      const endTime = Date.now();
      
      setResults(prev => [...prev, {
        ...endpoint,
        status: "error",
        statusCode: error.status || 0,
        responseTime: endTime - startTime,
        error: error.message,
        timestamp: new Date().toLocaleTimeString()
      }]);
    } finally {
      setLoading(false);
    }
  };

  const clearResults = () => setResults([]);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">API Connection Test</h1>
        <p className="text-muted-foreground">Base URL: {BASE_URL}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {testEndpoints.map((endpoint, index) => (
          <Button
            key={index}
            onClick={() => testApi(endpoint)}
            disabled={loading}
            variant="outline"
            className="h-auto p-4 flex flex-col items-start"
          >
            <span className="font-medium">{endpoint.name}</span>
            <span className="text-xs text-muted-foreground">{endpoint.method} {endpoint.url}</span>
          </Button>
        ))}
      </div>

      <div className="flex gap-2 mb-4">
        <Button onClick={clearResults} variant="outline" size="sm">
          Clear Results
        </Button>
      </div>

      <div className="space-y-4">
        {results.map((result, index) => (
          <Card key={index}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{result.name}</CardTitle>
                <div className="flex items-center gap-2">
                  <Badge variant={result.status === "success" ? "default" : "destructive"}>
                    {result.statusCode}
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    {result.responseTime}ms
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {result.timestamp}
                  </span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-sm">
                <p className="mb-2"><strong>Endpoint:</strong> {result.method} {result.url}</p>
                {result.status === "success" ? (
                  <div>
                    <p className="text-green-600 mb-2">✅ Success</p>
                    <pre className="bg-muted p-2 rounded text-xs overflow-auto max-h-32">
                      {JSON.stringify(result.data, null, 2)}
                    </pre>
                  </div>
                ) : (
                  <div>
                    <p className="text-red-600 mb-2">❌ Error</p>
                    <p className="text-red-600 text-xs">{result.error}</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ApiTest;