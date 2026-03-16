import { useState, useEffect } from 'react';
import { api } from '../api/client';

export function WalletSection({ refreshTrigger = 0 }: { refreshTrigger?: number }) {
  const [address, setAddress] = useState('0xabc');
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchWallet = async () => {
    setError(null);
    setResult(null);
    setLoading(true);
    try {
      const data = await api.getWallet(address);
      const raw = data.balance;
      const balanceDisplay =
        raw == null
          ? '0'
          : typeof raw === 'object'
            ? typeof (raw as { toString?: () => string }).toString === 'function'
              ? (raw as bigint).toString()
              : '0'
            : String(raw);
      setResult(`Balance: ${balanceDisplay}, Nonce: ${data.nonce}`);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to fetch wallet');
    } finally {
      setLoading(false);
    }
  };

  // Refetch wallet when a deposit/withdraw completes in Contract section
  useEffect(() => {
    if (refreshTrigger > 0) fetchWallet();
  }, [refreshTrigger]);

  return (
    <section>
      <h2>Wallet</h2>
      <input
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        placeholder="Address (e.g. 0xabc)"
      />
      <button type="button" onClick={fetchWallet} disabled={loading}>
        {loading ? 'Loading...' : 'Get balance'}
      </button>
      {result != null && <div className="result">{result}</div>}
      {error != null && <div className="error">{error}</div>}
    </section>
  );
}
