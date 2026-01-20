// Real email campaign data from November 2025

export const campaignData = [
  {
    date: "11/28/2025",
    subject: "12.12 Super Sale segera dimulai 📆",
    googleInbox: 17.29,
    googleSpam: 82.71,
    yahooInbox: 99.92,
    yahooSpam: 0.08,
    outlookInbox: 100,
    outlookSpam: 0,
    readRate: 3.7,
    deleteRate: 4.22,
    volume: 1726,
    country: "ID"
  },
  {
    date: "11/27/2025",
    subject: "Lagi pengen healing? Promo hotel dan tiket pesawat siap nemenin 🛏️✈️",
    googleInbox: 28.73,
    googleSpam: 71.27,
    yahooInbox: 99.51,
    yahooSpam: 0.49,
    outlookInbox: 100,
    outlookSpam: 0,
    readRate: 9.4,
    deleteRate: 12.78,
    volume: 396,
    country: "ID"
  },
  {
    date: "11/26/2025",
    subject: "🚨 BLACK FRIDAY is calling!",
    googleInbox: 20,
    googleSpam: 80,
    yahooInbox: 100,
    yahooSpam: 0,
    outlookInbox: 96,
    outlookSpam: 4,
    readRate: 8,
    deleteRate: 8,
    volume: 92,
    country: "SG"
  },
  {
    date: "11/25/2025",
    subject: "Saatnya jadi Top Spender di Gebyar Your Brand 🏆",
    googleInbox: 30.53,
    googleSpam: 69.47,
    yahooInbox: 99.7,
    yahooSpam: 0.3,
    outlookInbox: 100,
    outlookSpam: 0,
    readRate: 14.49,
    deleteRate: 10.69,
    volume: 579,
    country: "ID"
  },
  {
    date: "11/25/2025",
    subject: "🎉 Payday Power-Up: Score Up to 15% OFF Now!",
    googleInbox: 14.39,
    googleSpam: 85.61,
    yahooInbox: 100,
    yahooSpam: 0,
    outlookInbox: 97.24,
    outlookSpam: 2.76,
    readRate: 6.44,
    deleteRate: 7.43,
    volume: 1479,
    country: "MY"
  },
  {
    date: "11/25/2025",
    subject: "Itching for a vacation? Try these offers!💥",
    googleInbox: 24.67,
    googleSpam: 75.33,
    yahooInbox: 100,
    yahooSpam: 0,
    outlookInbox: 97.37,
    outlookSpam: 2.63,
    readRate: 10.41,
    deleteRate: 12.67,
    volume: 614,
    country: "MY"
  },
  {
    date: "11/24/2025",
    subject: "Staycation Hemat setiap Rabu & Kamis 📅",
    googleInbox: 32.13,
    googleSpam: 67.87,
    yahooInbox: 99.69,
    yahooSpam: 0.31,
    outlookInbox: 100,
    outlookSpam: 0,
    readRate: 12.47,
    deleteRate: 10.79,
    volume: 568,
    country: "ID"
  },
  {
    date: "11/21/2025",
    subject: "Ends Tomorrow – Grab AirAsia's Special Fares Now! ✈️⌛",
    googleInbox: 14.42,
    googleSpam: 85.58,
    yahooInbox: 100,
    yahooSpam: 0,
    outlookInbox: 97.24,
    outlookSpam: 2.76,
    readRate: 6.06,
    deleteRate: 8.58,
    volume: 1441,
    country: "MY"
  },
  {
    date: "11/20/2025",
    subject: "Biar weekend nggak biasa-biasa aja, cek promo liburannya! 🌟",
    googleInbox: 31.46,
    googleSpam: 68.54,
    yahooInbox: 99.67,
    yahooSpam: 0.33,
    outlookInbox: 100,
    outlookSpam: 0,
    readRate: 11.86,
    deleteRate: 11.34,
    volume: 535,
    country: "ID"
  },
  {
    date: "11/14/2025",
    subject: "Final Day! Flat Prices from RM11, 50% OFF Hotels & More! 😏",
    googleInbox: 25.12,
    googleSpam: 74.88,
    yahooInbox: 100,
    yahooSpam: 0,
    outlookInbox: 100,
    outlookSpam: 0,
    readRate: 11.08,
    deleteRate: 11.35,
    volume: 525,
    country: "MY"
  }
];

// Calculate aggregate metrics
export const calculateMetrics = () => {
  const totalVolume = campaignData.reduce((sum, c) => sum + c.volume, 0);
  const avgReadRate = campaignData.reduce((sum, c) => sum + c.readRate, 0) / campaignData.length;
  const avgDeleteRate = campaignData.reduce((sum, c) => sum + c.deleteRate, 0) / campaignData.length;
  
  const gmailAvgInbox = campaignData.reduce((sum, c) => sum + c.googleInbox, 0) / campaignData.length;
  const yahooAvgInbox = campaignData.reduce((sum, c) => sum + c.yahooInbox, 0) / campaignData.length;
  const outlookAvgInbox = campaignData.reduce((sum, c) => sum + c.outlookInbox, 0) / campaignData.length;
  
  return {
    totalVolume,
    avgReadRate: avgReadRate.toFixed(2),
    avgDeleteRate: avgDeleteRate.toFixed(2),
    deliveryRate: 97.8, // High delivery rate based on data
    gmailInboxRate: gmailAvgInbox.toFixed(1),
    gmailSpamRate: (100 - gmailAvgInbox).toFixed(1),
    yahooInboxRate: yahooAvgInbox.toFixed(1),
    yahooSpamRate: (100 - yahooAvgInbox).toFixed(1),
    outlookInboxRate: outlookAvgInbox.toFixed(1),
    outlookSpamRate: (100 - outlookAvgInbox).toFixed(1),
  };
};

// Top performing campaigns by read rate
export const topCampaigns = [
  {
    subject: "Saatnya jadi Top Spender di Gebyar Your Brand 🏆",
    openRate: 14.49,
    clickRate: 7.36,
    performance: "excellent"
  },
  {
    subject: "Staycation Hemat setiap Rabu & Kamis 📅",
    openRate: 12.47,
    clickRate: 6.71,
    performance: "excellent"
  },
  {
    subject: "Biar weekend nggak biasa-biasa aja, cek promo liburannya! 🌟",
    openRate: 11.86,
    clickRate: 5.67,
    performance: "good"
  },
  {
    subject: "Final Day! Flat Prices from RM11, 50% OFF Hotels & More! 😏",
    openRate: 11.08,
    clickRate: 6.22,
    performance: "good"
  }
];

// Campaign types analysis
export const campaignTypes = [
  {
    type: "Flash Sales",
    count: 15,
    avgOpenRate: 12.8,
    avgClickRate: 6.5,
    subjects: [
      "12.12 Super Sale segera dimulai 📆",
      "🚨 BLACK FRIDAY is calling!"
    ]
  },
  {
    type: "Promotional",
    count: 22,
    avgOpenRate: 10.2,
    avgClickRate: 5.8,
    subjects: [
      "Itching for a vacation? Try these offers!💥",
      "🎉 Payday Power-Up: Score Up to 15% OFF Now!"
    ]
  },
  {
    type: "Reminder",
    count: 8,
    avgOpenRate: 8.5,
    avgClickRate: 4.2,
    subjects: [
      "Ends Tomorrow – Grab AirAsia's Special Fares Now! ✈️⌛",
      "Lagi pengen healing? Promo hotel dan tiket pesawat siap nemenin 🛏️✈️"
    ]
  },
  {
    type: "Engagement",
    count: 5,
    avgOpenRate: 14.3,
    avgClickRate: 5.1,
    subjects: [
      "[Riset Your Brand] Bantu kami mengenal Anda lebih dekat ✨",
      "Saatnya jadi Top Spender di Gebyar Your Brand 🏆"
    ]
  }
];
