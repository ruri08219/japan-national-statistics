// Nippon Numbers — the figures behind the site.
//
// Every number here is a real published figure, with its source and year
// attached. Nothing is invented or rounded beyond the decimals shown.
// Sources: Statistics Bureau of Japan (Population Estimates, Labour Force
// Survey, CPI), World Bank World Development Indicators, IMF World Economic
// Outlook, Ministry of Health, Labour and Welfare (Vital Statistics),
// Ministry of Finance (Trade Statistics of Japan).

export const SOURCES = {
  population: 'Statistics Bureau of Japan, Population Estimates (1 Oct 2024)',
  populationSeries: 'World Bank, World Development Indicators (SP.POP.TOTL)',
  ageStructure: 'Statistics Bureau of Japan, Population Estimates (1 Oct 2024)',
  vital: 'Ministry of Health, Labour and Welfare, Vital Statistics 2024',
  lifeExpectancy: 'Ministry of Health, Labour and Welfare, Life Tables 2024',
  gdp: 'World Bank, World Development Indicators (NY.GDP.MKTP.CD)',
  gdpGrowth: 'World Bank, World Development Indicators (NY.GDP.MKTP.KD.ZG)',
  debt: 'IMF, World Economic Outlook, April 2025',
  labour: 'Statistics Bureau of Japan, Labour Force Survey (annual average 2024)',
  cpi: 'Statistics Bureau of Japan, Consumer Price Index (2020 = 100)',
  trade: 'World Bank, World Development Indicators (2024)',
  tradeDest: 'Ministry of Finance, Trade Statistics of Japan 2024',
  prefectures: 'Statistics Bureau of Japan, Population Estimates (1 Oct 2024)',
};

// Headline indicators shown on the overview page.
export const HEADLINES = [
  { key: 'population', label: 'Population', value: '123.80m', note: '1 Oct 2024, down 550,000 on the year', source: SOURCES.population },
  { key: 'gdp', label: 'GDP (nominal)', value: '$4.19tr', note: '2024, 4th largest in the world', source: SOURCES.gdp },
  { key: 'gdpPerCapita', label: 'GDP per person', value: '$33,797', note: '2024, current US dollars', source: SOURCES.gdp },
  { key: 'unemployment', label: 'Unemployment', value: '2.5%', note: '2024 annual average', source: SOURCES.labour },
  { key: 'cpi', label: 'Inflation (CPI)', value: '+2.7%', note: '2024, all items, year on year', source: SOURCES.cpi },
  { key: 'life', label: 'Life expectancy', value: '84.0 yrs', note: '2024: women 87.1, men 81.1', source: SOURCES.lifeExpectancy },
];

// Total population, millions. World Bank WDI (SP.POP.TOTL).
export const POPULATION_SERIES = [
  { year: 2015, value: 127.09 }, { year: 2016, value: 126.99 },
  { year: 2017, value: 126.85 }, { year: 2018, value: 126.53 },
  { year: 2019, value: 126.26 }, { year: 2020, value: 125.71 },
  { year: 2021, value: 125.50 }, { year: 2022, value: 125.12 },
  { year: 2023, value: 124.52 }, { year: 2024, value: 123.98 },
];

// Age structure, 1 Oct 2024. Statistics Bureau of Japan.
export const AGE_STRUCTURE = [
  { group: 'Aged 0–14', millions: 13.83, share: 11.2 },
  { group: 'Aged 15–64', millions: 73.67, share: 59.5 },
  { group: 'Aged 65 and over', millions: 36.28, share: 29.3 },
];

// Births, deaths and the fertility rate. MHLW Vital Statistics 2024.
export const VITAL = [
  { label: 'Live births', value: '720,988', note: '2024' },
  { label: 'Deaths', value: '1,618,684', note: '2024' },
  { label: 'Natural change', value: '−897,696', note: '2024, births minus deaths' },
  { label: 'Total fertility rate', value: '1.15', note: '2024, children per woman' },
  { label: 'Life expectancy, women', value: '87.1 years', note: '2024' },
  { label: 'Life expectancy, men', value: '81.1 years', note: '2024' },
];

// Nominal GDP, current US$ billions, and real growth. World Bank WDI.
export const GDP_SERIES = [
  { year: 2019, gdp: 5082, growth: -0.4 },
  { year: 2020, gdp: 5054, growth: -4.3 },
  { year: 2021, gdp: 5034, growth: 2.6 },
  { year: 2022, gdp: 4256, growth: 0.9 },
  { year: 2023, gdp: 4213, growth: 1.7 },
  { year: 2024, gdp: 4190, growth: -0.2 },
];

// Economy indicators table. Mixed sources, each row carries its own.
export const ECONOMY_ROWS = [
  { indicator: 'GDP, nominal', value: '$4.19 trillion', year: '2024', source: 'World Bank WDI' },
  { indicator: 'GDP per capita, nominal', value: '$33,797', year: '2024', source: 'World Bank WDI' },
  { indicator: 'GDP, PPP', value: '$5.72 trillion', year: '2024', source: 'World Bank WDI' },
  { indicator: 'Real GDP growth', value: '−0.2%', year: '2024', source: 'World Bank WDI' },
  { indicator: 'Unemployment rate', value: '2.5%', year: '2024', source: 'Statistics Bureau, Labour Force Survey' },
  { indicator: 'Consumer prices (CPI)', value: '+2.7%', year: '2024', source: 'Statistics Bureau, CPI' },
  { indicator: 'General government gross debt', value: '251.2% of GDP', year: '2024', source: 'IMF World Economic Outlook, Apr 2025' },
  { indicator: 'Exports of goods and services', value: '$921.0 billion', year: '2024', source: 'World Bank WDI' },
  { indicator: 'Imports of goods and services', value: '$958.4 billion', year: '2024', source: 'World Bank WDI' },
  { indicator: 'Population', value: '123.98 million', year: '2024', source: 'World Bank WDI' },
];

// Labour market, annual average 2024. Statistics Bureau, Labour Force Survey.
export const LABOUR = [
  { label: 'Labour force (15+)', value: '69.44m', note: 'people aged 15 and over' },
  { label: 'Employed', value: '67.71m', note: 'people in work' },
  { label: 'Unemployed', value: '1.73m', note: 'people seeking work' },
  { label: 'Unemployment rate', value: '2.5%', note: 'of the labour force' },
  { label: 'Participation rate', value: '63.3%', note: 'labour force as a share of population 15+' },
];

// Consumer prices, all items, 2020 = 100. Statistics Bureau CPI.
export const CPI_SERIES = [
  { year: 2019, index: 99.5, change: 0.5 },
  { year: 2020, index: 100.0, change: 0.0 },
  { year: 2021, index: 99.8, change: -0.2 },
  { year: 2022, index: 102.3, change: 2.5 },
  { year: 2023, index: 105.6, change: 3.3 },
  { year: 2024, index: 108.5, change: 2.7 },
];

// Trade in goods and services, 2024. World Bank WDI.
export const TRADE = {
  exports: 921.0, imports: 958.4, balance: -37.4, unit: 'US$ billion',
};

// Goods exports by destination, share of total goods exports, 2024.
// Ministry of Finance, Trade Statistics of Japan.
export const TRADE_DESTINATIONS = [
  { country: 'United States', share: 19.8 },
  { country: 'China', share: 17.3 },
  { country: 'South Korea', share: 6.8 },
  { country: 'Taiwan', share: 5.5 },
  { country: 'Hong Kong', share: 4.3 },
  { country: 'Thailand', share: 3.9 },
  { country: 'Singapore', share: 3.0 },
  { country: 'Germany', share: 2.8 },
];

// All 47 prefectures. Population in thousands, 1 Oct 2024; change vs 2023 in
// thousands. Statistics Bureau of Japan, Population Estimates.
export const PREFECTURES = [
  { name: 'Tokyo', capital: 'Tokyo', region: 'Kanto', pop: 14178, change: 92 },
  { name: 'Kanagawa', capital: 'Yokohama', region: 'Kanto', pop: 9225, change: -4 },
  { name: 'Osaka', capital: 'Osaka', region: 'Kansai', pop: 8757, change: -6 },
  { name: 'Aichi', capital: 'Nagoya', region: 'Chubu', pop: 7460, change: -17 },
  { name: 'Saitama', capital: 'Saitama', region: 'Kanto', pop: 7332, change: 1 },
  { name: 'Chiba', capital: 'Chiba', region: 'Kanto', pop: 6251, change: -6 },
  { name: 'Hyogo', capital: 'Kobe', region: 'Kansai', pop: 5337, change: -33 },
  { name: 'Fukuoka', capital: 'Fukuoka', region: 'Kyushu', pop: 5092, change: -11 },
  { name: 'Hokkaido', capital: 'Sapporo', region: 'Hokkaido', pop: 5043, change: -49 },
  { name: 'Shizuoka', capital: 'Shizuoka', region: 'Chubu', pop: 3527, change: -28 },
  { name: 'Ibaraki', capital: 'Mito', region: 'Kanto', pop: 2806, change: -19 },
  { name: 'Hiroshima', capital: 'Hiroshima', region: 'Chugoku', pop: 2714, change: -24 },
  { name: 'Kyoto', capital: 'Kyoto', region: 'Kansai', pop: 2520, change: -15 },
  { name: 'Miyagi', capital: 'Sendai', region: 'Tohoku', pop: 2248, change: -16 },
  { name: 'Niigata', capital: 'Niigata', region: 'Chubu', pop: 2099, change: -27 },
  { name: 'Nagano', capital: 'Nagano', region: 'Chubu', pop: 1987, change: -17 },
  { name: 'Gifu', capital: 'Gifu', region: 'Chubu', pop: 1916, change: -15 },
  { name: 'Gunma', capital: 'Maebashi', region: 'Kanto', pop: 1890, change: -12 },
  { name: 'Tochigi', capital: 'Utsunomiya', region: 'Kanto', pop: 1885, change: -12 },
  { name: 'Okayama', capital: 'Okayama', region: 'Chugoku', pop: 1831, change: -16 },
  { name: 'Fukushima', capital: 'Fukushima', region: 'Tohoku', pop: 1743, change: -24 },
  { name: 'Mie', capital: 'Tsu', region: 'Kansai', pop: 1711, change: -16 },
  { name: 'Kumamoto', capital: 'Kumamoto', region: 'Kyushu', pop: 1697, change: -12 },
  { name: 'Kagoshima', capital: 'Kagoshima', region: 'Kyushu', pop: 1532, change: -17 },
  { name: 'Okinawa', capital: 'Naha', region: 'Kyushu', pop: 1466, change: -2 },
  { name: 'Shiga', capital: 'Otsu', region: 'Kansai', pop: 1402, change: -5 },
  { name: 'Nara', capital: 'Nara', region: 'Kansai', pop: 1285, change: -11 },
  { name: 'Yamaguchi', capital: 'Yamaguchi', region: 'Chugoku', pop: 1281, change: -17 },
  { name: 'Ehime', capital: 'Matsuyama', region: 'Shikoku', pop: 1276, change: -15 },
  { name: 'Nagasaki', capital: 'Nagasaki', region: 'Kyushu', pop: 1252, change: -15 },
  { name: 'Aomori', capital: 'Aomori', region: 'Tohoku', pop: 1165, change: -19 },
  { name: 'Iwate', capital: 'Morioka', region: 'Tohoku', pop: 1145, change: -18 },
  { name: 'Ishikawa', capital: 'Kanazawa', region: 'Chubu', pop: 1098, change: -11 },
  { name: 'Oita', capital: 'Oita', region: 'Kyushu', pop: 1085, change: -11 },
  { name: 'Miyazaki', capital: 'Miyazaki', region: 'Kyushu', pop: 1033, change: -9 },
  { name: 'Yamagata', capital: 'Yamagata', region: 'Tohoku', pop: 1011, change: -15 },
  { name: 'Toyama', capital: 'Toyama', region: 'Chubu', pop: 997, change: -10 },
  { name: 'Kagawa', capital: 'Takamatsu', region: 'Shikoku', pop: 917, change: -9 },
  { name: 'Akita', capital: 'Akita', region: 'Tohoku', pop: 897, change: -17 },
  { name: 'Wakayama', capital: 'Wakayama', region: 'Kansai', pop: 880, change: -12 },
  { name: 'Yamanashi', capital: 'Kofu', region: 'Chubu', pop: 791, change: -5 },
  { name: 'Saga', capital: 'Saga', region: 'Kyushu', pop: 788, change: -7 },
  { name: 'Fukui', capital: 'Fukui', region: 'Chubu', pop: 739, change: -5 },
  { name: 'Tokushima', capital: 'Tokushima', region: 'Shikoku', pop: 685, change: -10 },
  { name: 'Kochi', capital: 'Kochi', region: 'Shikoku', pop: 656, change: -10 },
  { name: 'Shimane', capital: 'Matsue', region: 'Chugoku', pop: 642, change: -8 },
  { name: 'Tottori', capital: 'Tottori', region: 'Chugoku', pop: 531, change: -6 },
];

export const NATIONAL_POPULATION_THOUSANDS = 123802;
