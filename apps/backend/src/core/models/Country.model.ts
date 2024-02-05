import sequelize from "@exiry/core/models/db";
import { DataTypes, Model } from "sequelize";

interface CountryAttributes {
  id: number;
  iso2: string | null;
  iso3: string | null;
  shortName: string;
  longName: string;
  numCode: string | null;
  callingCode: string | null;
  isUnMember: boolean | null;
  ccTld: string | null;
}

interface CountryCreationAttributes {
  iso2?: string;
  iso3?: string;
  shortName: string;
  longName: string;
  numCode?: string;
  callingCode?: string;
  isUnMember?: boolean;
  ccTld?: string;
}

export interface CountryInstance
  extends Model<CountryAttributes, CountryCreationAttributes>,
    CountryAttributes {}

const Country = sequelize.define<CountryInstance>(
  "Country",
  {
    id: {
      type: DataTypes.INTEGER({ length: 5 }).UNSIGNED,
      primaryKey: true,
      allowNull: false,
      autoIncrement: true,
    },
    iso2: {
      type: DataTypes.STRING(2),
      allowNull: true,
    },
    iso3: {
      type: DataTypes.STRING(3),
      allowNull: true,
    },
    shortName: {
      field: "short_name",
      type: DataTypes.STRING(80),
      allowNull: false,
    },
    longName: {
      field: "long_name",
      type: DataTypes.STRING(80),
      allowNull: false,
    },
    numCode: {
      field: "num_code",
      type: DataTypes.STRING(6),
      allowNull: true,
    },
    callingCode: {
      field: "calling_code",
      type: DataTypes.STRING(8),
      allowNull: true,
    },
    ccTld: {
      field: "cc_tld",
      type: DataTypes.STRING(5),
      allowNull: true,
    },
    isUnMember: {
      field: "is_un_member",
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: true,
    },
  },
  {
    tableName: "countries",
  }
);

export default Country;
