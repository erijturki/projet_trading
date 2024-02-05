-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- HÃ´te : 127.0.0.1
-- GÃ©nÃ©rÃ© le : mer. 10 jan. 2024 Ã  16:43
-- Version du serveur : 10.4.27-MariaDB
-- Version de PHP : 7.4.33
SET
  SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";

START TRANSACTION;

SET
  time_zone = "+00:00";

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */
;

/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */
;

/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */
;

/*!40101 SET NAMES utf8mb4 */
;

--
-- Base de donnÃ©es : `exiry`
--
-- --------------------------------------------------------
--
-- Structure de la table `tbl_activity_log`
--
CREATE TABLE `tbl_activity_log` (
  `id` int(10) UNSIGNED NOT NULL,
  `description` varchar(255) NOT NULL,
  `user_id` int(10) UNSIGNED DEFAULT NULL,
  `user_name` varchar(100) DEFAULT NULL,
  `user_email` varchar(100) DEFAULT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

-- --------------------------------------------------------
--
-- Structure de la table `tbl_countries`
--
CREATE TABLE `tbl_countries` (
  `id` int(5) UNSIGNED NOT NULL,
  `iso2` varchar(2) DEFAULT NULL,
  `iso3` varchar(3) DEFAULT NULL,
  `short_name` varchar(80) NOT NULL,
  `long_name` varchar(80) NOT NULL,
  `num_code` varchar(6) DEFAULT NULL,
  `calling_code` varchar(8) DEFAULT NULL,
  `cc_tld` varchar(5) DEFAULT NULL,
  `is_un_member` tinyint(1) DEFAULT 1,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

--
-- DÃ©chargement des donnÃ©es de la table `tbl_countries`
--
INSERT INTO
  `tbl_countries` (
    `id`,
    `iso2`,
    `iso3`,
    `short_name`,
    `long_name`,
    `num_code`,
    `calling_code`,
    `cc_tld`,
    `is_un_member`,
    `created_at`,
    `updated_at`
  )
VALUES
  (
    1,
    'AF',
    'AFG',
    'Afghanistan',
    'Islamic Republic of Afghanistan',
    '004',
    '93',
    '.af',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    2,
    'AX',
    'ALA',
    'Aland Islands',
    'Ã…land Islands',
    '248',
    '358',
    '.ax',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    3,
    'AL',
    'ALB',
    'Albania',
    'Republic of Albania',
    '008',
    '355',
    '.al',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    4,
    'DZ',
    'DZA',
    'Algeria',
    'People\'s Democratic Republic of Algeria',
    '012',
    '213',
    '.dz',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    5,
    'AS',
    'ASM',
    'American Samoa',
    'American Samoa',
    '016',
    '1+684',
    '.as',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    6,
    'AD',
    'AND',
    'Andorra',
    'Principality of Andorra',
    '020',
    '376',
    '.ad',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    7,
    'AO',
    'AGO',
    'Angola',
    'Republic of Angola',
    '024',
    '244',
    '.ao',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    8,
    'AI',
    'AIA',
    'Anguilla',
    'Anguilla',
    '660',
    '1+264',
    '.ai',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    9,
    'AQ',
    'ATA',
    'Antarctica',
    'Antarctica',
    '010',
    '672',
    '.aq',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    10,
    'AG',
    'ATG',
    'Antigua and Barbuda',
    'Antigua and Barbuda',
    '028',
    '1+268',
    '.ag',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    11,
    'AR',
    'ARG',
    'Argentina',
    'Argentine Republic',
    '032',
    '54',
    '.ar',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    12,
    'AM',
    'ARM',
    'Armenia',
    'Republic of Armenia',
    '051',
    '374',
    '.am',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    13,
    'AW',
    'ABW',
    'Aruba',
    'Aruba',
    '533',
    '297',
    '.aw',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    14,
    'AU',
    'AUS',
    'Australia',
    'Commonwealth of Australia',
    '036',
    '61',
    '.au',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    15,
    'AT',
    'AUT',
    'Austria',
    'Republic of Austria',
    '040',
    '43',
    '.at',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    16,
    'AZ',
    'AZE',
    'Azerbaijan',
    'Republic of Azerbaijan',
    '031',
    '994',
    '.az',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    17,
    'BS',
    'BHS',
    'Bahamas',
    'Commonwealth of The Bahamas',
    '044',
    '1+242',
    '.bs',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    18,
    'BH',
    'BHR',
    'Bahrain',
    'Kingdom of Bahrain',
    '048',
    '973',
    '.bh',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    19,
    'BD',
    'BGD',
    'Bangladesh',
    'People\'s Republic of Bangladesh',
    '050',
    '880',
    '.bd',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    20,
    'BB',
    'BRB',
    'Barbados',
    'Barbados',
    '052',
    '1+246',
    '.bb',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    21,
    'BY',
    'BLR',
    'Belarus',
    'Republic of Belarus',
    '112',
    '375',
    '.by',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    22,
    'BE',
    'BEL',
    'Belgium',
    'Kingdom of Belgium',
    '056',
    '32',
    '.be',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    23,
    'BZ',
    'BLZ',
    'Belize',
    'Belize',
    '084',
    '501',
    '.bz',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    24,
    'BJ',
    'BEN',
    'Benin',
    'Republic of Benin',
    '204',
    '229',
    '.bj',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    25,
    'BM',
    'BMU',
    'Bermuda',
    'Bermuda Islands',
    '060',
    '1+441',
    '.bm',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    26,
    'BT',
    'BTN',
    'Bhutan',
    'Kingdom of Bhutan',
    '064',
    '975',
    '.bt',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    27,
    'BO',
    'BOL',
    'Bolivia',
    'Plurinational State of Bolivia',
    '068',
    '591',
    '.bo',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    28,
    'BQ',
    'BES',
    'Bonaire, Sint Eustatius and Saba',
    'Bonaire, Sint Eustatius and Saba',
    '535',
    '599',
    '.bq',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    29,
    'BA',
    'BIH',
    'Bosnia and Herzegovina',
    'Bosnia and Herzegovina',
    '070',
    '387',
    '.ba',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    30,
    'BW',
    'BWA',
    'Botswana',
    'Republic of Botswana',
    '072',
    '267',
    '.bw',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    31,
    'BV',
    'BVT',
    'Bouvet Island',
    'Bouvet Island',
    '074',
    'NONE',
    '.bv',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    32,
    'BR',
    'BRA',
    'Brazil',
    'Federative Republic of Brazil',
    '076',
    '55',
    '.br',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    33,
    'IO',
    'IOT',
    'British Indian Ocean Territory',
    'British Indian Ocean Territory',
    '086',
    '246',
    '.io',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    34,
    'BN',
    'BRN',
    'Brunei',
    'Brunei Darussalam',
    '096',
    '673',
    '.bn',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    35,
    'BG',
    'BGR',
    'Bulgaria',
    'Republic of Bulgaria',
    '100',
    '359',
    '.bg',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    36,
    'BF',
    'BFA',
    'Burkina Faso',
    'Burkina Faso',
    '854',
    '226',
    '.bf',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    37,
    'BI',
    'BDI',
    'Burundi',
    'Republic of Burundi',
    '108',
    '257',
    '.bi',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    38,
    'KH',
    'KHM',
    'Cambodia',
    'Kingdom of Cambodia',
    '116',
    '855',
    '.kh',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    39,
    'CM',
    'CMR',
    'Cameroon',
    'Republic of Cameroon',
    '120',
    '237',
    '.cm',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    40,
    'CA',
    'CAN',
    'Canada',
    'Canada',
    '124',
    '1',
    '.ca',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    41,
    'CV',
    'CPV',
    'Cape Verde',
    'Republic of Cape Verde',
    '132',
    '238',
    '.cv',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    42,
    'KY',
    'CYM',
    'Cayman Islands',
    'The Cayman Islands',
    '136',
    '1+345',
    '.ky',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    43,
    'CF',
    'CAF',
    'Central African Republic',
    'Central African Republic',
    '140',
    '236',
    '.cf',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    44,
    'TD',
    'TCD',
    'Chad',
    'Republic of Chad',
    '148',
    '235',
    '.td',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    45,
    'CL',
    'CHL',
    'Chile',
    'Republic of Chile',
    '152',
    '56',
    '.cl',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    46,
    'CN',
    'CHN',
    'China',
    'People\'s Republic of China',
    '156',
    '86',
    '.cn',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    47,
    'CX',
    'CXR',
    'Christmas Island',
    'Christmas Island',
    '162',
    '61',
    '.cx',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    48,
    'CC',
    'CCK',
    'Cocos (Keeling) Islands',
    'Cocos (Keeling) Islands',
    '166',
    '61',
    '.cc',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    49,
    'CO',
    'COL',
    'Colombia',
    'Republic of Colombia',
    '170',
    '57',
    '.co',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    50,
    'KM',
    'COM',
    'Comoros',
    'Union of the Comoros',
    '174',
    '269',
    '.km',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    51,
    'CG',
    'COG',
    'Congo',
    'Republic of the Congo',
    '178',
    '242',
    '.cg',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    52,
    'CK',
    'COK',
    'Cook Islands',
    'Cook Islands',
    '184',
    '682',
    '.ck',
    NULL,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    53,
    'CR',
    'CRI',
    'Costa Rica',
    'Republic of Costa Rica',
    '188',
    '506',
    '.cr',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    54,
    'CI',
    'CIV',
    'Cote d\'ivoire (Ivory Coast)',
    'Republic of CÃ´te d\'Ivoire',
    '384',
    '225',
    '.ci',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    55,
    'HR',
    'HRV',
    'Croatia',
    'Republic of Croatia',
    '191',
    '385',
    '.hr',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    56,
    'CU',
    'CUB',
    'Cuba',
    'Republic of Cuba',
    '192',
    '53',
    '.cu',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    57,
    'CW',
    'CUW',
    'Curacao',
    'CuraÃ§ao',
    '531',
    '599',
    '.cw',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    58,
    'CY',
    'CYP',
    'Cyprus',
    'Republic of Cyprus',
    '196',
    '357',
    '.cy',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    59,
    'CZ',
    'CZE',
    'Czech Republic',
    'Czech Republic',
    '203',
    '420',
    '.cz',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    60,
    'CD',
    'COD',
    'Democratic Republic of the Congo',
    'Democratic Republic of the Congo',
    '180',
    '243',
    '.cd',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    61,
    'DK',
    'DNK',
    'Denmark',
    'Kingdom of Denmark',
    '208',
    '45',
    '.dk',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    62,
    'DJ',
    'DJI',
    'Djibouti',
    'Republic of Djibouti',
    '262',
    '253',
    '.dj',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    63,
    'DM',
    'DMA',
    'Dominica',
    'Commonwealth of Dominica',
    '212',
    '1+767',
    '.dm',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    64,
    'DO',
    'DOM',
    'Dominican Republic',
    'Dominican Republic',
    '214',
    '1+809, 8',
    '.do',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    65,
    'EC',
    'ECU',
    'Ecuador',
    'Republic of Ecuador',
    '218',
    '593',
    '.ec',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    66,
    'EG',
    'EGY',
    'Egypt',
    'Arab Republic of Egypt',
    '818',
    '20',
    '.eg',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    67,
    'SV',
    'SLV',
    'El Salvador',
    'Republic of El Salvador',
    '222',
    '503',
    '.sv',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    68,
    'GQ',
    'GNQ',
    'Equatorial Guinea',
    'Republic of Equatorial Guinea',
    '226',
    '240',
    '.gq',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    69,
    'ER',
    'ERI',
    'Eritrea',
    'State of Eritrea',
    '232',
    '291',
    '.er',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    70,
    'EE',
    'EST',
    'Estonia',
    'Republic of Estonia',
    '233',
    '372',
    '.ee',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    71,
    'ET',
    'ETH',
    'Ethiopia',
    'Federal Democratic Republic of Ethiopia',
    '231',
    '251',
    '.et',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    72,
    'FK',
    'FLK',
    'Falkland Islands (Malvinas)',
    'The Falkland Islands (Malvinas)',
    '238',
    '500',
    '.fk',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    73,
    'FO',
    'FRO',
    'Faroe Islands',
    'The Faroe Islands',
    '234',
    '298',
    '.fo',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    74,
    'FJ',
    'FJI',
    'Fiji',
    'Republic of Fiji',
    '242',
    '679',
    '.fj',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    75,
    'FI',
    'FIN',
    'Finland',
    'Republic of Finland',
    '246',
    '358',
    '.fi',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    76,
    'FR',
    'FRA',
    'France',
    'French Republic',
    '250',
    '33',
    '.fr',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    77,
    'GF',
    'GUF',
    'French Guiana',
    'French Guiana',
    '254',
    '594',
    '.gf',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    78,
    'PF',
    'PYF',
    'French Polynesia',
    'French Polynesia',
    '258',
    '689',
    '.pf',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    79,
    'TF',
    'ATF',
    'French Southern Territories',
    'French Southern Territories',
    '260',
    NULL,
    '.tf',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    80,
    'GA',
    'GAB',
    'Gabon',
    'Gabonese Republic',
    '266',
    '241',
    '.ga',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    81,
    'GM',
    'GMB',
    'Gambia',
    'Republic of The Gambia',
    '270',
    '220',
    '.gm',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    82,
    'GE',
    'GEO',
    'Georgia',
    'Georgia',
    '268',
    '995',
    '.ge',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    83,
    'DE',
    'DEU',
    'Germany',
    'Federal Republic of Germany',
    '276',
    '49',
    '.de',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    84,
    'GH',
    'GHA',
    'Ghana',
    'Republic of Ghana',
    '288',
    '233',
    '.gh',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    85,
    'GI',
    'GIB',
    'Gibraltar',
    'Gibraltar',
    '292',
    '350',
    '.gi',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    86,
    'GR',
    'GRC',
    'Greece',
    'Hellenic Republic',
    '300',
    '30',
    '.gr',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    87,
    'GL',
    'GRL',
    'Greenland',
    'Greenland',
    '304',
    '299',
    '.gl',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    88,
    'GD',
    'GRD',
    'Grenada',
    'Grenada',
    '308',
    '1+473',
    '.gd',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    89,
    'GP',
    'GLP',
    'Guadaloupe',
    'Guadeloupe',
    '312',
    '590',
    '.gp',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    90,
    'GU',
    'GUM',
    'Guam',
    'Guam',
    '316',
    '1+671',
    '.gu',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    91,
    'GT',
    'GTM',
    'Guatemala',
    'Republic of Guatemala',
    '320',
    '502',
    '.gt',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    92,
    'GG',
    'GGY',
    'Guernsey',
    'Guernsey',
    '831',
    '44',
    '.gg',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    93,
    'GN',
    'GIN',
    'Guinea',
    'Republic of Guinea',
    '324',
    '224',
    '.gn',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    94,
    'GW',
    'GNB',
    'Guinea-Bissau',
    'Republic of Guinea-Bissau',
    '624',
    '245',
    '.gw',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    95,
    'GY',
    'GUY',
    'Guyana',
    'Co-operative Republic of Guyana',
    '328',
    '592',
    '.gy',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    96,
    'HT',
    'HTI',
    'Haiti',
    'Republic of Haiti',
    '332',
    '509',
    '.ht',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    97,
    'HM',
    'HMD',
    'Heard Island and McDonald Islands',
    'Heard Island and McDonald Islands',
    '334',
    'NONE',
    '.hm',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    98,
    'HN',
    'HND',
    'Honduras',
    'Republic of Honduras',
    '340',
    '504',
    '.hn',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    99,
    'HK',
    'HKG',
    'Hong Kong',
    'Hong Kong',
    '344',
    '852',
    '.hk',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    100,
    'HU',
    'HUN',
    'Hungary',
    'Hungary',
    '348',
    '36',
    '.hu',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    101,
    'IS',
    'ISL',
    'Iceland',
    'Republic of Iceland',
    '352',
    '354',
    '.is',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    102,
    'IN',
    'IND',
    'India',
    'Republic of India',
    '356',
    '91',
    '.in',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    103,
    'ID',
    'IDN',
    'Indonesia',
    'Republic of Indonesia',
    '360',
    '62',
    '.id',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    104,
    'IR',
    'IRN',
    'Iran',
    'Islamic Republic of Iran',
    '364',
    '98',
    '.ir',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    105,
    'IQ',
    'IRQ',
    'Iraq',
    'Republic of Iraq',
    '368',
    '964',
    '.iq',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    106,
    'IE',
    'IRL',
    'Ireland',
    'Ireland',
    '372',
    '353',
    '.ie',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    107,
    'IM',
    'IMN',
    'Isle of Man',
    'Isle of Man',
    '833',
    '44',
    '.im',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    108,
    'IL',
    'ISR',
    'Israel',
    'State of Israel',
    '376',
    '972',
    '.il',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    109,
    'IT',
    'ITA',
    'Italy',
    'Italian Republic',
    '380',
    '39',
    '.jm',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    110,
    'JM',
    'JAM',
    'Jamaica',
    'Jamaica',
    '388',
    '1+876',
    '.jm',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    111,
    'JP',
    'JPN',
    'Japan',
    'Japan',
    '392',
    '81',
    '.jp',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    112,
    'JE',
    'JEY',
    'Jersey',
    'The Bailiwick of Jersey',
    '832',
    '44',
    '.je',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    113,
    'JO',
    'JOR',
    'Jordan',
    'Hashemite Kingdom of Jordan',
    '400',
    '962',
    '.jo',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    114,
    'KZ',
    'KAZ',
    'Kazakhstan',
    'Republic of Kazakhstan',
    '398',
    '7',
    '.kz',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    115,
    'KE',
    'KEN',
    'Kenya',
    'Republic of Kenya',
    '404',
    '254',
    '.ke',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    116,
    'KI',
    'KIR',
    'Kiribati',
    'Republic of Kiribati',
    '296',
    '686',
    '.ki',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    117,
    'XK',
    '---',
    'Kosovo',
    'Republic of Kosovo',
    '---',
    '381',
    '',
    NULL,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    118,
    'KW',
    'KWT',
    'Kuwait',
    'State of Kuwait',
    '414',
    '965',
    '.kw',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    119,
    'KG',
    'KGZ',
    'Kyrgyzstan',
    'Kyrgyz Republic',
    '417',
    '996',
    '.kg',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    120,
    'LA',
    'LAO',
    'Laos',
    'Lao People\'s Democratic Republic',
    '418',
    '856',
    '.la',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    121,
    'LV',
    'LVA',
    'Latvia',
    'Republic of Latvia',
    '428',
    '371',
    '.lv',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    122,
    'LB',
    'LBN',
    'Lebanon',
    'Republic of Lebanon',
    '422',
    '961',
    '.lb',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    123,
    'LS',
    'LSO',
    'Lesotho',
    'Kingdom of Lesotho',
    '426',
    '266',
    '.ls',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    124,
    'LR',
    'LBR',
    'Liberia',
    'Republic of Liberia',
    '430',
    '231',
    '.lr',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    125,
    'LY',
    'LBY',
    'Libya',
    'Libya',
    '434',
    '218',
    '.ly',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    126,
    'LI',
    'LIE',
    'Liechtenstein',
    'Principality of Liechtenstein',
    '438',
    '423',
    '.li',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    127,
    'LT',
    'LTU',
    'Lithuania',
    'Republic of Lithuania',
    '440',
    '370',
    '.lt',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    128,
    'LU',
    'LUX',
    'Luxembourg',
    'Grand Duchy of Luxembourg',
    '442',
    '352',
    '.lu',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    129,
    'MO',
    'MAC',
    'Macao',
    'The Macao Special Administrative Region',
    '446',
    '853',
    '.mo',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    130,
    'MK',
    'MKD',
    'Macedonia',
    'The Former Yugoslav Republic of Macedonia',
    '807',
    '389',
    '.mk',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    131,
    'MG',
    'MDG',
    'Madagascar',
    'Republic of Madagascar',
    '450',
    '261',
    '.mg',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    132,
    'MW',
    'MWI',
    'Malawi',
    'Republic of Malawi',
    '454',
    '265',
    '.mw',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    133,
    'MY',
    'MYS',
    'Malaysia',
    'Malaysia',
    '458',
    '60',
    '.my',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    134,
    'MV',
    'MDV',
    'Maldives',
    'Republic of Maldives',
    '462',
    '960',
    '.mv',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    135,
    'ML',
    'MLI',
    'Mali',
    'Republic of Mali',
    '466',
    '223',
    '.ml',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    136,
    'MT',
    'MLT',
    'Malta',
    'Republic of Malta',
    '470',
    '356',
    '.mt',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    137,
    'MH',
    'MHL',
    'Marshall Islands',
    'Republic of the Marshall Islands',
    '584',
    '692',
    '.mh',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    138,
    'MQ',
    'MTQ',
    'Martinique',
    'Martinique',
    '474',
    '596',
    '.mq',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    139,
    'MR',
    'MRT',
    'Mauritania',
    'Islamic Republic of Mauritania',
    '478',
    '222',
    '.mr',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    140,
    'MU',
    'MUS',
    'Mauritius',
    'Republic of Mauritius',
    '480',
    '230',
    '.mu',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    141,
    'YT',
    'MYT',
    'Mayotte',
    'Mayotte',
    '175',
    '262',
    '.yt',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    142,
    'MX',
    'MEX',
    'Mexico',
    'United Mexican States',
    '484',
    '52',
    '.mx',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    143,
    'FM',
    'FSM',
    'Micronesia',
    'Federated States of Micronesia',
    '583',
    '691',
    '.fm',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    144,
    'MD',
    'MDA',
    'Moldava',
    'Republic of Moldova',
    '498',
    '373',
    '.md',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    145,
    'MC',
    'MCO',
    'Monaco',
    'Principality of Monaco',
    '492',
    '377',
    '.mc',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    146,
    'MN',
    'MNG',
    'Mongolia',
    'Mongolia',
    '496',
    '976',
    '.mn',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    147,
    'ME',
    'MNE',
    'Montenegro',
    'Montenegro',
    '499',
    '382',
    '.me',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    148,
    'MS',
    'MSR',
    'Montserrat',
    'Montserrat',
    '500',
    '1+664',
    '.ms',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    149,
    'MA',
    'MAR',
    'Morocco',
    'Kingdom of Morocco',
    '504',
    '212',
    '.ma',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    150,
    'MZ',
    'MOZ',
    'Mozambique',
    'Republic of Mozambique',
    '508',
    '258',
    '.mz',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    151,
    'MM',
    'MMR',
    'Myanmar (Burma)',
    'Republic of the Union of Myanmar',
    '104',
    '95',
    '.mm',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    152,
    'NA',
    'NAM',
    'Namibia',
    'Republic of Namibia',
    '516',
    '264',
    '.na',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    153,
    'NR',
    'NRU',
    'Nauru',
    'Republic of Nauru',
    '520',
    '674',
    '.nr',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    154,
    'NP',
    'NPL',
    'Nepal',
    'Federal Democratic Republic of Nepal',
    '524',
    '977',
    '.np',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    155,
    'NL',
    'NLD',
    'Netherlands',
    'Kingdom of the Netherlands',
    '528',
    '31',
    '.nl',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    156,
    'NC',
    'NCL',
    'New Caledonia',
    'New Caledonia',
    '540',
    '687',
    '.nc',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    157,
    'NZ',
    'NZL',
    'New Zealand',
    'New Zealand',
    '554',
    '64',
    '.nz',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    158,
    'NI',
    'NIC',
    'Nicaragua',
    'Republic of Nicaragua',
    '558',
    '505',
    '.ni',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    159,
    'NE',
    'NER',
    'Niger',
    'Republic of Niger',
    '562',
    '227',
    '.ne',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    160,
    'NG',
    'NGA',
    'Nigeria',
    'Federal Republic of Nigeria',
    '566',
    '234',
    '.ng',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    161,
    'NU',
    'NIU',
    'Niue',
    'Niue',
    '570',
    '683',
    '.nu',
    NULL,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    162,
    'NF',
    'NFK',
    'Norfolk Island',
    'Norfolk Island',
    '574',
    '672',
    '.nf',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    163,
    'KP',
    'PRK',
    'North Korea',
    'Democratic People\'s Republic of Korea',
    '408',
    '850',
    '.kp',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    164,
    'MP',
    'MNP',
    'Northern Mariana Islands',
    'Northern Mariana Islands',
    '580',
    '1+670',
    '.mp',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    165,
    'NO',
    'NOR',
    'Norway',
    'Kingdom of Norway',
    '578',
    '47',
    '.no',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    166,
    'OM',
    'OMN',
    'Oman',
    'Sultanate of Oman',
    '512',
    '968',
    '.om',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    167,
    'PK',
    'PAK',
    'Pakistan',
    'Islamic Republic of Pakistan',
    '586',
    '92',
    '.pk',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    168,
    'PW',
    'PLW',
    'Palau',
    'Republic of Palau',
    '585',
    '680',
    '.pw',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    169,
    'PS',
    'PSE',
    'Palestine',
    'State of Palestine (or Occupied Palestinian Territory)',
    '275',
    '970',
    '.ps',
    NULL,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    170,
    'PA',
    'PAN',
    'Panama',
    'Republic of Panama',
    '591',
    '507',
    '.pa',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    171,
    'PG',
    'PNG',
    'Papua New Guinea',
    'Independent State of Papua New Guinea',
    '598',
    '675',
    '.pg',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    172,
    'PY',
    'PRY',
    'Paraguay',
    'Republic of Paraguay',
    '600',
    '595',
    '.py',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    173,
    'PE',
    'PER',
    'Peru',
    'Republic of Peru',
    '604',
    '51',
    '.pe',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    174,
    'PH',
    'PHL',
    'Phillipines',
    'Republic of the Philippines',
    '608',
    '63',
    '.ph',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    175,
    'PN',
    'PCN',
    'Pitcairn',
    'Pitcairn',
    '612',
    'NONE',
    '.pn',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    176,
    'PL',
    'POL',
    'Poland',
    'Republic of Poland',
    '616',
    '48',
    '.pl',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    177,
    'PT',
    'PRT',
    'Portugal',
    'Portuguese Republic',
    '620',
    '351',
    '.pt',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    178,
    'PR',
    'PRI',
    'Puerto Rico',
    'Commonwealth of Puerto Rico',
    '630',
    '1+939',
    '.pr',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    179,
    'QA',
    'QAT',
    'Qatar',
    'State of Qatar',
    '634',
    '974',
    '.qa',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    180,
    'RE',
    'REU',
    'Reunion',
    'RÃ©union',
    '638',
    '262',
    '.re',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    181,
    'RO',
    'ROU',
    'Romania',
    'Romania',
    '642',
    '40',
    '.ro',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    182,
    'RU',
    'RUS',
    'Russia',
    'Russian Federation',
    '643',
    '7',
    '.ru',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    183,
    'RW',
    'RWA',
    'Rwanda',
    'Republic of Rwanda',
    '646',
    '250',
    '.rw',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    184,
    'BL',
    'BLM',
    'Saint Barthelemy',
    'Saint BarthÃ©lemy',
    '652',
    '590',
    '.bl',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    185,
    'SH',
    'SHN',
    'Saint Helena',
    'Saint Helena, Ascension and Tristan da Cunha',
    '654',
    '290',
    '.sh',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    186,
    'KN',
    'KNA',
    'Saint Kitts and Nevis',
    'Federation of Saint Christopher and Nevis',
    '659',
    '1+869',
    '.kn',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    187,
    'LC',
    'LCA',
    'Saint Lucia',
    'Saint Lucia',
    '662',
    '1+758',
    '.lc',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    188,
    'MF',
    'MAF',
    'Saint Martin',
    'Saint Martin',
    '663',
    '590',
    '.mf',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    189,
    'PM',
    'SPM',
    'Saint Pierre and Miquelon',
    'Saint Pierre and Miquelon',
    '666',
    '508',
    '.pm',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    190,
    'VC',
    'VCT',
    'Saint Vincent and the Grenadines',
    'Saint Vincent and the Grenadines',
    '670',
    '1+784',
    '.vc',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    191,
    'WS',
    'WSM',
    'Samoa',
    'Independent State of Samoa',
    '882',
    '685',
    '.ws',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    192,
    'SM',
    'SMR',
    'San Marino',
    'Republic of San Marino',
    '674',
    '378',
    '.sm',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    193,
    'ST',
    'STP',
    'Sao Tome and Principe',
    'Democratic Republic of\r\nSÃ£o TomÃ© and PrÃ­ncipe',
    '678',
    '239',
    '.st',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    194,
    'SA',
    'SAU',
    'Saudi Arabia',
    'Kingdom of Saudi Arabia',
    '682',
    '966',
    '.sa',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    195,
    'SN',
    'SEN',
    'Senegal',
    'Republic of Senegal',
    '686',
    '221',
    '.sn',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    196,
    'RS',
    'SRB',
    'Serbia',
    'Republic of Serbia',
    '688',
    '381',
    '.rs',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    197,
    'SC',
    'SYC',
    'Seychelles',
    'Republic of Seychelles',
    '690',
    '248',
    '.sc',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    198,
    'SL',
    'SLE',
    'Sierra Leone',
    'Republic of Sierra Leone',
    '694',
    '232',
    '.sl',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    199,
    'SG',
    'SGP',
    'Singapore',
    'Republic of Singapore',
    '702',
    '65',
    '.sg',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    200,
    'SX',
    'SXM',
    'Sint Maarten',
    'Sint Maarten',
    '534',
    '1+721',
    '.sx',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    201,
    'SK',
    'SVK',
    'Slovakia',
    'Slovak Republic',
    '703',
    '421',
    '.sk',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    202,
    'SI',
    'SVN',
    'Slovenia',
    'Republic of Slovenia',
    '705',
    '386',
    '.si',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    203,
    'SB',
    'SLB',
    'Solomon Islands',
    'Solomon Islands',
    '090',
    '677',
    '.sb',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    204,
    'SO',
    'SOM',
    'Somalia',
    'Somali Republic',
    '706',
    '252',
    '.so',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    205,
    'ZA',
    'ZAF',
    'South Africa',
    'Republic of South Africa',
    '710',
    '27',
    '.za',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    206,
    'GS',
    'SGS',
    'South Georgia and the South Sandwich Islands',
    'South Georgia and the South Sandwich Islands',
    '239',
    '500',
    '.gs',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    207,
    'KR',
    'KOR',
    'South Korea',
    'Republic of Korea',
    '410',
    '82',
    '.kr',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    208,
    'SS',
    'SSD',
    'South Sudan',
    'Republic of South Sudan',
    '728',
    '211',
    '.ss',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    209,
    'ES',
    'ESP',
    'Spain',
    'Kingdom of Spain',
    '724',
    '34',
    '.es',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    210,
    'LK',
    'LKA',
    'Sri Lanka',
    'Democratic Socialist Republic of Sri Lanka',
    '144',
    '94',
    '.lk',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    211,
    'SD',
    'SDN',
    'Sudan',
    'Republic of the Sudan',
    '729',
    '249',
    '.sd',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    212,
    'SR',
    'SUR',
    'Suriname',
    'Republic of Suriname',
    '740',
    '597',
    '.sr',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    213,
    'SJ',
    'SJM',
    'Svalbard and Jan Mayen',
    'Svalbard and Jan Mayen',
    '744',
    '47',
    '.sj',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    214,
    'SZ',
    'SWZ',
    'Swaziland',
    'Kingdom of Swaziland',
    '748',
    '268',
    '.sz',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    215,
    'SE',
    'SWE',
    'Sweden',
    'Kingdom of Sweden',
    '752',
    '46',
    '.se',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    216,
    'CH',
    'CHE',
    'Switzerland',
    'Swiss Confederation',
    '756',
    '41',
    '.ch',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    217,
    'SY',
    'SYR',
    'Syria',
    'Syrian Arab Republic',
    '760',
    '963',
    '.sy',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    218,
    'TW',
    'TWN',
    'Taiwan',
    'Republic of China (Taiwan)',
    '158',
    '886',
    '.tw',
    NULL,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    219,
    'TJ',
    'TJK',
    'Tajikistan',
    'Republic of Tajikistan',
    '762',
    '992',
    '.tj',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    220,
    'TZ',
    'TZA',
    'Tanzania',
    'United Republic of Tanzania',
    '834',
    '255',
    '.tz',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    221,
    'TH',
    'THA',
    'Thailand',
    'Kingdom of Thailand',
    '764',
    '66',
    '.th',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    222,
    'TL',
    'TLS',
    'Timor-Leste (East Timor)',
    'Democratic Republic of Timor-Leste',
    '626',
    '670',
    '.tl',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    223,
    'TG',
    'TGO',
    'Togo',
    'Togolese Republic',
    '768',
    '228',
    '.tg',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    224,
    'TK',
    'TKL',
    'Tokelau',
    'Tokelau',
    '772',
    '690',
    '.tk',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    225,
    'TO',
    'TON',
    'Tonga',
    'Kingdom of Tonga',
    '776',
    '676',
    '.to',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    226,
    'TT',
    'TTO',
    'Trinidad and Tobago',
    'Republic of Trinidad and Tobago',
    '780',
    '1+868',
    '.tt',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    227,
    'TN',
    'TUN',
    'Tunisia',
    'Republic of Tunisia',
    '788',
    '216',
    '.tn',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    228,
    'TR',
    'TUR',
    'Turkey',
    'Republic of Turkey',
    '792',
    '90',
    '.tr',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    229,
    'TM',
    'TKM',
    'Turkmenistan',
    'Turkmenistan',
    '795',
    '993',
    '.tm',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    230,
    'TC',
    'TCA',
    'Turks and Caicos Islands',
    'Turks and Caicos Islands',
    '796',
    '1+649',
    '.tc',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    231,
    'TV',
    'TUV',
    'Tuvalu',
    'Tuvalu',
    '798',
    '688',
    '.tv',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    232,
    'UG',
    'UGA',
    'Uganda',
    'Republic of Uganda',
    '800',
    '256',
    '.ug',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    233,
    'UA',
    'UKR',
    'Ukraine',
    'Ukraine',
    '804',
    '380',
    '.ua',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    234,
    'AE',
    'ARE',
    'United Arab Emirates',
    'United Arab Emirates',
    '784',
    '971',
    '.ae',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    235,
    'GB',
    'GBR',
    'United Kingdom',
    'United Kingdom of Great Britain and Nothern Ireland',
    '826',
    '44',
    '.uk',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    236,
    'US',
    'USA',
    'United States',
    'United States of America',
    '840',
    '1',
    '.us',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    237,
    'UM',
    'UMI',
    'United States Minor Outlying Islands',
    'United States Minor Outlying Islands',
    '581',
    'NONE',
    'NONE',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    238,
    'UY',
    'URY',
    'Uruguay',
    'Eastern Republic of Uruguay',
    '858',
    '598',
    '.uy',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    239,
    'UZ',
    'UZB',
    'Uzbekistan',
    'Republic of Uzbekistan',
    '860',
    '998',
    '.uz',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    240,
    'VU',
    'VUT',
    'Vanuatu',
    'Republic of Vanuatu',
    '548',
    '678',
    '.vu',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    241,
    'VA',
    'VAT',
    'Vatican City',
    'State of the Vatican City',
    '336',
    '39',
    '.va',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    242,
    'VE',
    'VEN',
    'Venezuela',
    'Bolivarian Republic of Venezuela',
    '862',
    '58',
    '.ve',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    243,
    'VN',
    'VNM',
    'Vietnam',
    'Socialist Republic of Vietnam',
    '704',
    '84',
    '.vn',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    244,
    'VG',
    'VGB',
    'Virgin Islands, British',
    'British Virgin Islands',
    '092',
    '1+284',
    '.vg',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    245,
    'VI',
    'VIR',
    'Virgin Islands, US',
    'Virgin Islands of the United States',
    '850',
    '1+340',
    '.vi',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    246,
    'WF',
    'WLF',
    'Wallis and Futuna',
    'Wallis and Futuna',
    '876',
    '681',
    '.wf',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    247,
    'EH',
    'ESH',
    'Western Sahara',
    'Western Sahara',
    '732',
    '212',
    '.eh',
    0,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    248,
    'YE',
    'YEM',
    'Yemen',
    'Republic of Yemen',
    '887',
    '967',
    '.ye',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    249,
    'ZM',
    'ZMB',
    'Zambia',
    'Republic of Zambia',
    '894',
    '260',
    '.zm',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  ),
  (
    250,
    'ZW',
    'ZWE',
    'Zimbabwe',
    'Republic of Zimbabwe',
    '716',
    '263',
    '.zw',
    1,
    '2021-09-04 20:06:05',
    '2021-09-04 20:06:05'
  );

-- --------------------------------------------------------
--
-- Structure de la table `tbl_currencies`
--
CREATE TABLE `tbl_currencies` (
  `id` int(10) UNSIGNED NOT NULL,
  `name` varchar(30) NOT NULL,
  `symbol` varchar(3) DEFAULT NULL,
  `decimals` int(1) UNSIGNED NOT NULL DEFAULT 2,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `is_blocked` tinyint(1) NOT NULL DEFAULT 0
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

--
-- DÃ©chargement des donnÃ©es de la table `tbl_currencies`
--
INSERT INTO
  `tbl_currencies` (
    `id`,
    `name`,
    `symbol`,
    `decimals`,
    `created_at`,
    `updated_at`,
    `is_blocked`
  )
VALUES
  (
    4,
    'Dinar Tunisien',
    'TND',
    3,
    '2022-11-17 15:47:58',
    '2023-06-22 08:48:53',
    0
  ),
  (
    5,
    'euro',
    'EUR',
    2,
    '2022-11-17 15:48:42',
    '2023-06-22 08:48:56',
    0
  ),
  (
    7,
    'dollar amÃ©ricain',
    'USD',
    2,
    '2022-11-17 15:47:58',
    '2023-06-22 08:49:00',
    0
  ),
  (
    15,
    'dollar canadien',
    'CAD',
    2,
    '2023-01-03 16:13:13',
    '2023-06-21 09:09:46',
    1
  ),
  (
    18,
    'Marocain',
    'MAD',
    3,
    '2023-01-19 14:28:31',
    '2023-06-22 08:49:06',
    0
  );

-- --------------------------------------------------------
--
-- Structure de la table `tbl_db_version`
--
CREATE TABLE `tbl_db_version` (
  `id` int(10) UNSIGNED NOT NULL,
  `version` varchar(12) NOT NULL,
  `label` varchar(200) DEFAULT NULL,
  `executed_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

-- --------------------------------------------------------
--
-- Structure de la table `tbl_email_templates`
--
CREATE TABLE `tbl_email_templates` (
  `id` int(10) UNSIGNED NOT NULL,
  `slug` varchar(120) NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `category_id` int(10) UNSIGNED NOT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

--
-- DÃ©chargement des donnÃ©es de la table `tbl_email_templates`
--
INSERT INTO
  `tbl_email_templates` (
    `id`,
    `slug`,
    `is_active`,
    `category_id`,
    `created_at`,
    `updated_at`
  )
VALUES
  (
    3,
    'user-forget-password-request',
    1,
    1,
    '2021-09-04 13:53:11',
    '2021-09-04 13:53:11'
  ),
  (
    4,
    'user-password-reset',
    1,
    1,
    '2021-09-04 13:53:11',
    '2021-09-04 13:53:11'
  );

-- --------------------------------------------------------
--
-- Structure de la table `tbl_email_templates_categories`
--
CREATE TABLE `tbl_email_templates_categories` (
  `id` int(10) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

--
-- DÃ©chargement des donnÃ©es de la table `tbl_email_templates_categories`
--
INSERT INTO
  `tbl_email_templates_categories` (`id`, `name`, `created_at`, `updated_at`)
VALUES
  (
    1,
    'User authentication and management',
    '2021-09-04 13:44:55',
    '2021-09-04 13:44:55'
  );

-- --------------------------------------------------------
--
-- Structure de la table `tbl_email_templates_contents`
--
CREATE TABLE `tbl_email_templates_contents` (
  `id` int(10) UNSIGNED NOT NULL,
  `email_template_id` int(10) UNSIGNED NOT NULL,
  `language` varchar(5) NOT NULL,
  `subject` varchar(255) NOT NULL,
  `body` text NOT NULL,
  `from_name` varchar(100) DEFAULT NULL,
  `is_plain_text` tinyint(1) NOT NULL DEFAULT 0,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

--
-- DÃ©chargement des donnÃ©es de la table `tbl_email_templates_contents`
--
INSERT INTO
  `tbl_email_templates_contents` (
    `id`,
    `email_template_id`,
    `language`,
    `subject`,
    `body`,
    `from_name`,
    `is_plain_text`,
    `created_at`,
    `updated_at`
  )
VALUES
  (
    3,
    3,
    'en_US',
    'Password Reset Email',
    '<p>Hello {{firstName}} {{lastName}},</p><p></p><p>We have received your request to reset the password for your {{platformName}} account.</p><p>To proceed with the password reset, please click on the link below:</p><p>{{resetPasswordLink}}</p><p>If you encounter any difficulties accessing your account or performing this operation, feel free to contact us at the following email address: <a target=\"_blank\" href=\"mailto:customer-service@timsoft-group.com\">customer-service@timsoft-group.com</a>.</p><p></p><p>Best regards,</p><p>Timsoft Customer Service</p>',
    NULL,
    0,
    '2021-09-04 15:15:31',
    '2023-08-22 09:58:15'
  ),
  (
    4,
    4,
    'en_US',
    'Your password has been successfully reset',
    '<p>Hello {{firstName}} {{lastName}},</p><p>We are pleased to inform you that your password reset request for your Timdesk account has been successfully completed.</p>',
    '{{platformName}} Account',
    0,
    '2021-09-04 15:26:02',
    '2023-09-12 09:38:53'
  ),
  (
    7,
    3,
    'fr_FR',
    'Email de rÃ©initialisation de mot de passe',
    '<p><strong>Bonjour {{firstName}} {{lastName}}, </strong></p><p></p><p>Nous avons bien reÃ§u votre demande de rÃ©initialisation de mot de passe pour votre compte {{platformName}}.</p><p>Afin de procÃ©der Ã  la rÃ©initialisation de votre mot de passe, veuillez cliquer sur le lien ci-dessous :</p><p>{{resetPasswordLink}}</p><p>Si vous rencontrez des difficultÃ©s pour accÃ©der Ã  votre compte ou pour effectuer cette opÃ©ration, n\'hÃ©sitez pas Ã  nous contacter Ã  l\'adresse e-mail suivante : <a target=\"_blank\" href=\"mailto:customer-service@timsoft-group.com\">customer-service@timsoft-group.com</a>.</p><p></p><p>Cordialement,</p><p>Timsoft Customer Service</p>',
    NULL,
    0,
    '2021-09-04 15:15:31',
    '2023-08-22 09:58:29'
  ),
  (
    26,
    4,
    'fr_FR',
    'Votre mot de passe est maintenant rÃ©initialisÃ©',
    '<p>Bonjour {{firstName}} {{lastName}},</p><p>Nous vous informons que votre demande de rÃ©initialisation de mot de passe votre compte Timdesk a Ã©tÃ© Ã©ffectuÃ©e avec succÃ¨s.</p>',
    NULL,
    0,
    '2023-03-16 11:22:34',
    '2023-08-22 09:37:23'
  );

-- --------------------------------------------------------
--
-- Structure de la table `tbl_email_templates_variables`
--
CREATE TABLE `tbl_email_templates_variables` (
  `id` int(10) UNSIGNED NOT NULL,
  `name` varchar(60) NOT NULL,
  `description` varchar(255) DEFAULT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

--
-- DÃ©chargement des donnÃ©es de la table `tbl_email_templates_variables`
--
INSERT INTO
  `tbl_email_templates_variables` (
    `id`,
    `name`,
    `description`,
    `created_at`,
    `updated_at`
  )
VALUES
  (
    1,
    '{{firstName}}',
    'PrÃ©nom du destinataire',
    '2021-09-04 14:48:55',
    '2021-09-04 14:48:55'
  ),
  (
    2,
    '{{lastName}}',
    'Nom du destinataire',
    '2021-09-04 14:53:57',
    '2021-09-04 14:53:57'
  ),
  (
    10,
    '{{resetPasswordLink}}',
    'L\'url de rÃ©initialisation de mot de passe Ã  envoyer Ã  l\'utilisateur',
    '2021-09-04 14:53:57',
    '2021-09-04 14:53:57'
  );

-- --------------------------------------------------------
--
-- Structure de la table `tbl_email_templates_variables_links`
--
CREATE TABLE `tbl_email_templates_variables_links` (
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `email_template_id` int(10) UNSIGNED NOT NULL,
  `email_template_variable_id` int(10) UNSIGNED NOT NULL
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

--
-- DÃ©chargement des donnÃ©es de la table `tbl_email_templates_variables_links`
--
INSERT INTO
  `tbl_email_templates_variables_links` (
    `created_at`,
    `updated_at`,
    `email_template_id`,
    `email_template_variable_id`
  )
VALUES
  (
    '2021-09-04 15:18:11',
    '2021-09-04 15:18:11',
    3,
    1
  ),
  (
    '2021-09-04 15:18:11',
    '2021-09-04 15:18:11',
    3,
    2
  ),
  (
    '2021-09-04 15:18:11',
    '2021-09-04 15:18:11',
    3,
    10
  ),
  (
    '2021-09-04 15:26:27',
    '2021-09-04 15:26:27',
    4,
    1
  ),
  (
    '2021-09-04 15:26:27',
    '2021-09-04 15:26:27',
    4,
    2
  );

-- --------------------------------------------------------
--
-- Structure de la table `tbl_options`
--
CREATE TABLE `tbl_options` (
  `id` int(10) UNSIGNED NOT NULL,
  `name` varchar(100) NOT NULL,
  `value` text DEFAULT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

--
-- DÃ©chargement des donnÃ©es de la table `tbl_options`
--
INSERT INTO
  `tbl_options` (
    `id`,
    `name`,
    `value`,
    `created_at`,
    `updated_at`
  )
VALUES
  (
    1,
    'ignore_not_found_email_on_forget_password',
    '0',
    '2022-11-11 17:23:29',
    '2023-03-08 15:49:39'
  ),
  (
    2,
    'use_email_validation',
    'true',
    '2022-11-11 17:23:29',
    '2023-03-08 15:49:39'
  ),
  (
    3,
    'require_email_validation_to_login',
    'true',
    '2022-11-11 17:23:29',
    '2023-03-08 15:49:39'
  ),
  (
    4,
    'reset_passkey_lifespan',
    '21600',
    '2022-11-11 17:23:29',
    '2023-04-25 10:05:39'
  ),
  (
    5,
    'default_role',
    '1',
    '2022-11-11 17:23:29',
    '2023-03-08 15:49:39'
  ),
  (
    6,
    'email_default_address',
    'noreply@timdesk.com',
    '2022-11-11 17:23:29',
    '2023-07-07 15:26:37'
  ),
  (
    7,
    'email_default_sender_name',
    'timDesk',
    '2022-11-11 17:23:29',
    '2023-07-07 15:26:37'
  ),
  (
    8,
    'email_subject_prefix',
    'timDesk',
    '2022-11-11 17:23:29',
    '2023-07-07 15:26:37'
  ),
  (
    9,
    'session_lifespan',
    '1d',
    '2022-11-11 17:23:29',
    '2023-04-25 10:05:39'
  ),
  (
    10,
    'default_language',
    'en_US',
    '2022-11-11 17:23:29',
    '2023-04-25 10:05:39'
  ),
  (
    11,
    'platform_support_email',
    'support.timdesk@timsoft-group.com',
    '2022-11-11 17:23:29',
    '2023-07-07 15:26:37'
  ),
  (
    12,
    'platform_default_signature',
    '<p>Cordialement </p>',
    '2022-11-11 17:23:29',
    '2023-07-07 15:26:37'
  ),
  (
    13,
    'business_address_street',
    'Av. Ahmed Sikilli',
    '2022-11-11 17:23:29',
    '2022-11-11 17:23:29'
  ),
  (
    14,
    'business_address_city',
    'Sfax',
    '2022-11-11 17:23:29',
    '2022-11-11 17:23:29'
  ),
  (
    15,
    'business_address_country_id',
    '227',
    '2022-11-11 17:23:29',
    '2022-11-11 17:23:29'
  ),
  (
    16,
    'business_address_zip',
    '3027',
    '2022-11-11 17:23:29',
    '2022-11-11 17:23:29'
  ),
  (
    17,
    'storage-type',
    'fs',
    '2022-12-13 13:33:42',
    '2023-04-04 10:44:07'
  ),
  (
    18,
    'upload-folder',
    'C:\\Users\\LENOVO\\Desktop\\work\\support-kru\\apps\\backend\\public\\uploads',
    '2022-12-13 13:33:42',
    '2023-04-04 10:44:07'
  ),
  (
    19,
    'allowed-upload-types',
    'application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,text/csv, application/pdf, application/vnd.oasis.opendocument.text,application/vnd.oasis.opendocument.spreadsheet,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/msword, image/avif,image/bmp,image/gif,image/vnd.microsoft.icon,image/jpeg,image/jpg,image/png,image/svg+xml,image/tiff',
    '2022-12-13 13:34:16',
    '2023-04-04 10:44:07'
  ),
  (
    20,
    'max-upload-file-size',
    '838860800',
    '2022-12-13 13:34:42',
    '2023-04-04 10:44:07'
  ),
  (
    32,
    'default_manager_id',
    '3',
    '2023-05-18 11:19:03',
    '2023-05-18 11:19:03'
  ),
  (
    33,
    'logo_light',
    'http://localhost:8885/uploads/logo-pictures/att-1698771709-541-4039.png',
    '2023-10-30 15:46:25',
    '2023-10-31 17:01:49'
  ),
  (
    34,
    'logo_dark',
    'http://localhost:8885/uploads/logo-pictures/att-1698771595-541-3071.png',
    '2023-10-30 15:46:25',
    '2023-10-31 16:59:55'
  );

-- --------------------------------------------------------
--
-- Structure de la table `tbl_scopes`
--
CREATE TABLE `tbl_scopes` (
  `id` int(10) UNSIGNED NOT NULL,
  `scope_group_id` int(10) UNSIGNED DEFAULT NULL,
  `slug` varchar(50) NOT NULL,
  `name_fr` varchar(50) DEFAULT '',
  `name_en` varchar(50) DEFAULT '',
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

--
-- DÃ©chargement des donnÃ©es de la table `tbl_scopes`
--
INSERT INTO
  `tbl_scopes` (
    `id`,
    `scope_group_id`,
    `slug`,
    `name_fr`,
    `name_en`,
    `created_at`,
    `updated_at`
  )
VALUES
  (
    1,
    3,
    'view',
    '',
    '',
    '2023-10-11 15:17:35',
    '2023-10-11 15:17:35'
  ),
  (
    5,
    3,
    'edit',
    '',
    '',
    '2023-10-11 15:17:35',
    '2023-10-11 15:17:35'
  ),
  (
    7,
    1,
    'view',
    '',
    '',
    '2023-10-11 15:17:35',
    '2023-10-11 15:17:35'
  ),
  (
    11,
    1,
    'edit',
    '',
    '',
    '2023-10-11 15:17:35',
    '2023-10-11 15:17:35'
  ),
  (
    13,
    2,
    'view',
    '',
    '',
    '2023-10-11 15:17:35',
    '2023-10-11 15:17:35'
  ),
  (
    19,
    4,
    'view',
    '',
    '',
    '2023-10-11 15:17:35',
    '2023-10-11 15:17:35'
  ),
  (
    23,
    4,
    'edit',
    '',
    '',
    '2023-10-11 15:17:35',
    '2023-10-11 15:17:35'
  ),
  (
    25,
    5,
    'view',
    '',
    '',
    '2023-10-11 15:17:35',
    '2023-10-11 15:17:35'
  ),
  (
    28,
    5,
    'create',
    '',
    '',
    '2023-10-11 15:17:35',
    '2023-10-11 15:17:35'
  ),
  (
    29,
    5,
    'edit',
    '',
    '',
    '2023-10-11 15:17:35',
    '2023-10-11 15:17:35'
  ),
  (
    30,
    5,
    'delete',
    '',
    '',
    '2023-10-11 15:17:35',
    '2023-10-11 15:17:35'
  );

-- --------------------------------------------------------
--
-- Structure de la table `tbl_scope_groups`
--
CREATE TABLE `tbl_scope_groups` (
  `id` int(10) UNSIGNED NOT NULL,
  `name` varchar(100) NOT NULL,
  `slug` varchar(100) NOT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

--
-- DÃ©chargement des donnÃ©es de la table `tbl_scope_groups`
--
INSERT INTO
  `tbl_scope_groups` (`id`, `name`, `slug`, `created_at`, `updated_at`)
VALUES
  (
    1,
    'permissions',
    'permissions',
    '2023-10-11 16:49:00',
    '2023-10-11 16:49:00'
  ),
  (
    2,
    'activity-log',
    'activity-log',
    '2023-10-11 16:49:00',
    '2023-10-11 16:49:00'
  ),
  (
    3,
    'options',
    'options',
    '2023-10-11 16:50:46',
    '2023-10-11 16:50:46'
  ),
  (
    4,
    'email-templates',
    'email-templates',
    '2023-10-11 16:50:46',
    '2023-10-11 16:50:46'
  ),
  (
    5,
    'users',
    'users',
    '2023-10-11 16:50:46',
    '2023-10-11 16:50:46'
  );

-- --------------------------------------------------------
--
-- Structure de la table `tbl_users`
--
CREATE TABLE `tbl_users` (
  `id` int(10) UNSIGNED NOT NULL,
  `email` varchar(100) DEFAULT NULL,
  `archived_email` varchar(100) DEFAULT NULL,
  `phone_number` varchar(100) DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `first_name` varchar(100) DEFAULT NULL,
  `last_name` varchar(100) DEFAULT NULL,
  `profile_image` varchar(200) DEFAULT NULL,
  `language` varchar(5) DEFAULT 'fr_FR',
  `direction` varchar(3) DEFAULT NULL,
  `is_admin` tinyint(1) DEFAULT 0,
  `is_active` tinyint(1) DEFAULT 0,
  `is_email_valid` tinyint(1) DEFAULT 0,
  `role_id` int(10) UNSIGNED DEFAULT NULL,
  `last_ip` varchar(32) DEFAULT NULL,
  `last_login` datetime DEFAULT NULL,
  `new_pass_key_requested_agent` varchar(255) DEFAULT NULL,
  `last_password_change` datetime DEFAULT NULL,
  `new_pass_key` varchar(128) DEFAULT NULL,
  `new_pass_key_requested_at` datetime DEFAULT NULL,
  `new_pass_key_requested_ip` varchar(32) DEFAULT NULL,
  `email_activation_key` varchar(128) DEFAULT NULL,
  `email_activated_at` datetime DEFAULT NULL,
  `title` varchar(50) DEFAULT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  `mode` varchar(10) NOT NULL DEFAULT 'light'
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

--
-- DÃ©chargement des donnÃ©es de la table `tbl_users`
--
INSERT INTO
  `tbl_users` (
    `id`,
    `email`,
    `archived_email`,
    `phone_number`,
    `password`,
    `first_name`,
    `last_name`,
    `profile_image`,
    `language`,
    `direction`,
    `is_admin`,
    `is_active`,
    `is_email_valid`,
    `role_id`,
    `last_ip`,
    `last_login`,
    `new_pass_key_requested_agent`,
    `last_password_change`,
    `new_pass_key`,
    `new_pass_key_requested_at`,
    `new_pass_key_requested_ip`,
    `email_activation_key`,
    `email_activated_at`,
    `title`,
    `created_at`,
    `updated_at`,
    `mode`
  )
VALUES
  (
    541,
    'hamza.k@tekru.net',
    NULL,
    '51133526',
    '$2b$10$BW3JekZBO3LsFjict5b6euzx.kRCldoZ6yo3q.fK1EX2x9tYhBX5S',
    'Hamza',
    'KHLIFI',
    'att-1698761381-541-6678.png',
    'fr_FR',
    NULL,
    1,
    1,
    1,
    1,
    NULL,
    '2024-01-10 15:14:30',
    NULL,
    NULL,
    'eb17b9c91c95e0bfa873938d7663a424685f4c22ab47b970065bd99c9f6a02c1aa1db8152ca1ad7ecad0c0eea4ba780d10969971a67523f42e337ee1967bded1',
    '2023-09-15 12:40:43',
    NULL,
    NULL,
    NULL,
    '',
    '2023-08-09 10:41:44',
    '2024-01-10 15:14:30',
    'light'
  );

-- --------------------------------------------------------
--
-- Structure de la table `tbl_users_roles`
--
CREATE TABLE `tbl_users_roles` (
  `id` int(10) UNSIGNED NOT NULL,
  `name` varchar(100) NOT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

--
-- DÃ©chargement des donnÃ©es de la table `tbl_users_roles`
--
INSERT INTO
  `tbl_users_roles` (`id`, `name`, `created_at`, `updated_at`)
VALUES
  (
    1,
    'Administrateur',
    '2021-08-27 22:30:36',
    '2023-05-08 16:10:41'
  ),
  (
    2,
    'Collaborateur',
    '2021-08-27 23:20:30',
    '2023-09-18 16:58:35'
  );

-- --------------------------------------------------------
--
-- Structure de la table `tbl_users_roles_scopes`
--
CREATE TABLE `tbl_users_roles_scopes` (
  `id` int(11) NOT NULL,
  `role_id` int(3) UNSIGNED NOT NULL,
  `scope_id` int(10) UNSIGNED NOT NULL,
  `created_at` datetime NOT NULL
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_general_ci;

--
-- DÃ©chargement des donnÃ©es de la table `tbl_users_roles_scopes`
--
INSERT INTO
  `tbl_users_roles_scopes` (`id`, `role_id`, `scope_id`, `created_at`)
VALUES
  (584, 16, 1, '2023-11-01 17:07:38'),
  (585, 16, 5, '2023-11-01 17:07:38'),
  (586, 16, 7, '2023-11-01 17:07:38'),
  (587, 16, 11, '2023-11-01 17:07:38'),
  (588, 16, 13, '2023-11-01 17:07:38'),
  (589, 16, 19, '2023-11-01 17:07:38'),
  (590, 16, 23, '2023-11-01 17:07:38'),
  (591, 16, 25, '2023-11-01 17:07:38'),
  (592, 16, 28, '2023-11-01 17:07:38'),
  (593, 16, 29, '2023-11-01 17:07:38'),
  (594, 16, 30, '2023-11-01 17:07:38'),
  (849, 1, 1, '2023-11-01 17:07:54'),
  (850, 1, 5, '2023-11-01 17:07:54'),
  (851, 1, 7, '2023-11-01 17:07:54'),
  (852, 1, 11, '2023-11-01 17:07:54'),
  (853, 1, 13, '2023-11-01 17:07:54'),
  (854, 1, 19, '2023-11-01 17:07:54'),
  (855, 1, 23, '2023-11-01 17:07:54'),
  (856, 1, 25, '2023-11-01 17:07:54'),
  (857, 1, 28, '2023-11-01 17:07:54'),
  (858, 1, 29, '2023-11-01 17:07:54'),
  (859, 1, 30, '2023-11-01 17:07:54'),
  (902, 3, 1, '2023-11-01 17:09:50'),
  (903, 3, 5, '2023-11-01 17:09:50'),
  (904, 3, 7, '2023-11-01 17:09:50'),
  (905, 3, 11, '2023-11-01 17:09:50'),
  (906, 3, 13, '2023-11-01 17:09:50'),
  (907, 3, 19, '2023-11-01 17:09:50'),
  (908, 3, 23, '2023-11-01 17:09:50'),
  (909, 3, 25, '2023-11-01 17:09:50'),
  (910, 3, 28, '2023-11-01 17:09:50'),
  (911, 3, 29, '2023-11-01 17:09:50'),
  (912, 3, 30, '2023-11-01 17:09:50');

--
-- Index pour les tables dÃ©chargÃ©es
--
--
-- Index pour la table `tbl_activity_log`
--
ALTER TABLE
  `tbl_activity_log`
ADD
  PRIMARY KEY (`id`),
ADD
  UNIQUE KEY `id` (`id`),
ADD
  KEY `user_id` (`user_id`);

--
-- Index pour la table `tbl_countries`
--
ALTER TABLE
  `tbl_countries`
ADD
  PRIMARY KEY (`id`);

--
-- Index pour la table `tbl_currencies`
--
ALTER TABLE
  `tbl_currencies`
ADD
  PRIMARY KEY (`id`);

--
-- Index pour la table `tbl_db_version`
--
ALTER TABLE
  `tbl_db_version`
ADD
  PRIMARY KEY (`id`);

--
-- Index pour la table `tbl_email_templates`
--
ALTER TABLE
  `tbl_email_templates`
ADD
  PRIMARY KEY (`id`),
ADD
  UNIQUE KEY `id` (`id`),
ADD
  UNIQUE KEY `slug` (`slug`),
ADD
  KEY `category_id` (`category_id`);

--
-- Index pour la table `tbl_email_templates_categories`
--
ALTER TABLE
  `tbl_email_templates_categories`
ADD
  PRIMARY KEY (`id`);

--
-- Index pour la table `tbl_email_templates_contents`
--
ALTER TABLE
  `tbl_email_templates_contents`
ADD
  PRIMARY KEY (`id`),
ADD
  KEY `email_template_id` (`email_template_id`);

--
-- Index pour la table `tbl_email_templates_variables`
--
ALTER TABLE
  `tbl_email_templates_variables`
ADD
  PRIMARY KEY (`id`);

--
-- Index pour la table `tbl_email_templates_variables_links`
--
ALTER TABLE
  `tbl_email_templates_variables_links`
ADD
  PRIMARY KEY (`email_template_id`, `email_template_variable_id`),
ADD
  KEY `email_template_variable_id` (`email_template_variable_id`);

--
-- Index pour la table `tbl_options`
--
ALTER TABLE
  `tbl_options`
ADD
  PRIMARY KEY (`id`);

--
-- Index pour la table `tbl_scopes`
--
ALTER TABLE
  `tbl_scopes`
ADD
  PRIMARY KEY (`id`),
ADD
  UNIQUE KEY `id` (`id`),
ADD
  KEY `scope_group_id` (`scope_group_id`);

--
-- Index pour la table `tbl_scope_groups`
--
ALTER TABLE
  `tbl_scope_groups`
ADD
  PRIMARY KEY (`id`),
ADD
  UNIQUE KEY `id` (`id`),
ADD
  UNIQUE KEY `slug` (`slug`);

--
-- Index pour la table `tbl_users`
--
ALTER TABLE
  `tbl_users`
ADD
  PRIMARY KEY (`id`),
ADD
  UNIQUE KEY `id` (`id`),
ADD
  UNIQUE KEY `email` (`email`),
ADD
  UNIQUE KEY `email_2` (`email`),
ADD
  UNIQUE KEY `email_3` (`email`),
ADD
  UNIQUE KEY `email_4` (`email`),
ADD
  UNIQUE KEY `email_5` (`email`),
ADD
  UNIQUE KEY `email_6` (`email`),
ADD
  UNIQUE KEY `email_7` (`email`),
ADD
  UNIQUE KEY `email_8` (`email`),
ADD
  UNIQUE KEY `email_9` (`email`),
ADD
  UNIQUE KEY `email_10` (`email`),
ADD
  UNIQUE KEY `email_11` (`email`),
ADD
  UNIQUE KEY `email_12` (`email`),
ADD
  UNIQUE KEY `email_13` (`email`),
ADD
  UNIQUE KEY `email_14` (`email`),
ADD
  UNIQUE KEY `email_15` (`email`),
ADD
  UNIQUE KEY `email_16` (`email`),
ADD
  KEY `role_id` (`role_id`);

--
-- Index pour la table `tbl_users_roles`
--
ALTER TABLE
  `tbl_users_roles`
ADD
  PRIMARY KEY (`id`),
ADD
  UNIQUE KEY `id` (`id`);

--
-- Index pour la table `tbl_users_roles_scopes`
--
ALTER TABLE
  `tbl_users_roles_scopes`
ADD
  PRIMARY KEY (`id`),
ADD
  KEY `scope_id` (`scope_id`);

--
-- AUTO_INCREMENT pour les tables dÃ©chargÃ©es
--
--
-- AUTO_INCREMENT pour la table `tbl_activity_log`
--
ALTER TABLE
  `tbl_activity_log`
MODIFY
  `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `tbl_countries`
--
ALTER TABLE
  `tbl_countries`
MODIFY
  `id` int(5) UNSIGNED NOT NULL AUTO_INCREMENT,
  AUTO_INCREMENT = 251;

--
-- AUTO_INCREMENT pour la table `tbl_currencies`
--
ALTER TABLE
  `tbl_currencies`
MODIFY
  `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  AUTO_INCREMENT = 24;

--
-- AUTO_INCREMENT pour la table `tbl_db_version`
--
ALTER TABLE
  `tbl_db_version`
MODIFY
  `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  AUTO_INCREMENT = 64;

--
-- AUTO_INCREMENT pour la table `tbl_email_templates`
--
ALTER TABLE
  `tbl_email_templates`
MODIFY
  `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  AUTO_INCREMENT = 37;

--
-- AUTO_INCREMENT pour la table `tbl_email_templates_categories`
--
ALTER TABLE
  `tbl_email_templates_categories`
MODIFY
  `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  AUTO_INCREMENT = 5;

--
-- AUTO_INCREMENT pour la table `tbl_email_templates_contents`
--
ALTER TABLE
  `tbl_email_templates_contents`
MODIFY
  `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  AUTO_INCREMENT = 63;

--
-- AUTO_INCREMENT pour la table `tbl_email_templates_variables`
--
ALTER TABLE
  `tbl_email_templates_variables`
MODIFY
  `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  AUTO_INCREMENT = 52;

--
-- AUTO_INCREMENT pour la table `tbl_options`
--
ALTER TABLE
  `tbl_options`
MODIFY
  `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  AUTO_INCREMENT = 35;

--
-- AUTO_INCREMENT pour la table `tbl_scopes`
--
ALTER TABLE
  `tbl_scopes`
MODIFY
  `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  AUTO_INCREMENT = 128;

--
-- AUTO_INCREMENT pour la table `tbl_scope_groups`
--
ALTER TABLE
  `tbl_scope_groups`
MODIFY
  `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  AUTO_INCREMENT = 22;

--
-- AUTO_INCREMENT pour la table `tbl_users`
--
ALTER TABLE
  `tbl_users`
MODIFY
  `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  AUTO_INCREMENT = 557;

--
-- AUTO_INCREMENT pour la table `tbl_users_roles`
--
ALTER TABLE
  `tbl_users_roles`
MODIFY
  `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT,
  AUTO_INCREMENT = 17;

--
-- AUTO_INCREMENT pour la table `tbl_users_roles_scopes`
--
ALTER TABLE
  `tbl_users_roles_scopes`
MODIFY
  `id` int(11) NOT NULL AUTO_INCREMENT,
  AUTO_INCREMENT = 955;

--
-- Contraintes pour les tables dÃ©chargÃ©es
--
--
-- Contraintes pour la table `tbl_email_templates`
--
ALTER TABLE
  `tbl_email_templates`
ADD
  CONSTRAINT `tbl_email_templates_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `tbl_email_templates_categories` (`id`) ON DELETE NO ACTION ON UPDATE CASCADE;

--
-- Contraintes pour la table `tbl_email_templates_contents`
--
ALTER TABLE
  `tbl_email_templates_contents`
ADD
  CONSTRAINT `tbl_email_templates_contents_ibfk_1` FOREIGN KEY (`email_template_id`) REFERENCES `tbl_email_templates` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `tbl_scopes`
--
ALTER TABLE
  `tbl_scopes`
ADD
  CONSTRAINT `tbl_scopes_ibfk_1` FOREIGN KEY (`scope_group_id`) REFERENCES `tbl_scope_groups` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `tbl_users_roles_scopes`
--
ALTER TABLE
  `tbl_users_roles_scopes`
ADD
  CONSTRAINT `tbl_users_roles_scopes_ibfk_1` FOREIGN KEY (`scope_id`) REFERENCES `tbl_scopes` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */
;

/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */
;

/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */
;