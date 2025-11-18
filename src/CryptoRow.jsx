// CryptoRow.js
import React from 'react';

const CryptoRow = ({ coin, rank }) => {
  const formatPrice = (price) => {
    if (price >= 1) {
      return `$${price.toLocaleString()}`;
    } else {
      return `$${price.toFixed(6)}`;
    }
  };

  const formatMarketCap = (marketCap) => {
    if (marketCap >= 1e12) {
      return `$${(marketCap / 1e12).toFixed(2)}T`;
    } else if (marketCap >= 1e9) {
      return `$${(marketCap / 1e9).toFixed(2)}B`;
    } else if (marketCap >= 1e6) {
      return `$${(marketCap / 1e6).toFixed(0)}M`;
    }
    return `$${marketCap.toLocaleString()}`;
  };

  const getChangeClass = (change) => {
    return change >= 0 ? 'positive' : 'negative';
  };

  return (
    <tr className="crypto-row">
      <td className="rank-cell">{rank}</td>
      <td className="name-cell">
        <img src={coin.image} alt={coin.name} className="coin-image" />
        <span>{coin.name}</span>
      </td>
      <td className="symbol-cell">{coin.symbol.toUpperCase()}</td>
      <td className="price-cell">{formatPrice(coin.current_price)}</td>
      <td className={`change-cell ${getChangeClass(coin.price_change_percentage_24h)}`}>
        {coin.price_change_percentage_24h ? coin.price_change_percentage_24h.toFixed(2) : 'N/A'}%
      </td>
      <td className="market-cap-cell">{formatMarketCap(coin.market_cap)}</td>
    </tr>
  );
};

export default CryptoRow;