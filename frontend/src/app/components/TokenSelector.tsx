import React from "react";

interface TokenSelectorProps {
  tokens: string[];
  selectedToken: string;
  onChange: (token: string) => void;
}

export const TokenSelector: React.FC<TokenSelectorProps> = ({
  tokens,
  selectedToken,
  onChange,
}) => (
  <select
    value={selectedToken}
    onChange={(e) => onChange(e.target.value)}
    className="border p-2 rounded"
  >
    {tokens.map((token) => (
      <option key={token} value={token}>
        {token}
      </option>
    ))}
  </select>
);
