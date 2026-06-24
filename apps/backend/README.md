### Options

| Name                                      | Default           | Type    | Description                                 |
| ----------------------------------------- | ----------------- | ------- | ------------------------------------------- |
| ignore_not_found_email_on_forget_password | false             | boolean |                                             |
| use_email_validation                      | false             | boolean | send an email validation on sign-up         |
| require_email_validation_to_login         | false             | boolean | allow users to login if email is not valid  |
| reset_passkey_lifespan                    | 21600             | int     | in seconds                                  |
| default_role                              | 1                 | int     | default role for user                       |
| email_default_address                     | null              | string  | default email as sender                     |
| email_default_sender_name                 | Exiry framework   | string  | default sender name                         |
| email_subject_prefix                      | Exiry             | string  | email subject prefix                        |
| session_lifespan                          | 1w                | string  | JWT session lifespan, number+unit           |
| default_language                          | en_US             | string  | i18n format language string                 |
| platform_support_email                    | erijturki432@gmail.com | string  | email address to show if user needs support |
| platform_default_signature                | null              | string  | default email signature                     |
| business_address_street                   | Av. Ahmed Sikilli | string  | business street address                     |
| business_address_city                     | Sfax              | string  | business street address                     |
| business_address_country_id               | 227               | int     | country id (see tbl_countries)              |
| business_address_zip                      | 3027              | string  | Business ZIP code                           |

### Errors

#### Auth errors

| Name             | Description                                                     |
| ---------------- | --------------------------------------------------------------- |
| BAD_USER         | Use does not exits, or email or password does not exist         |
| USER_DISABLED    | User is disabled                                                |
| UNAUTHENTICATED  | Requesting resources with Authentication wall                   |
| NOT_AUTHORIZED   | User is not authorized to access the resource                   |
| SESSION_EXPIRED  | User token has expired                                          |
| EMAIL_EXISTS     | Email already exists                                            |
| EMAIL_NOT_ACTIVE | User email is not activated (require_email_validation_to_login) |
| BAD_RESET_TOKEN  | Passkey is not found or expired                                 |

#### Misc

| Name                     | Description                                    |
| ------------------------ | ---------------------------------------------- |
| SERVER_ERROR             | Server is having issues processing the request |
| EMAIL_EXISTS             | Email already exists                           |
| EMAIL_SERVICE_DOWN       | Email service is not working                   |
| ERROR_UPDATING_PRIVILEGE | Error updating the requested privilege         |
| ERROR_PROCESSING_ROLE    | Error creating, updating or deleting a role    |
| INPUT_VALIDATION         | Error with inputted values                     |

#### Data

| Name           | Description                                             |
| -------------- | ------------------------------------------------------- |
| ITEM_NOT_FOUND | Requested item is not found or not authorized to access |
| BAS_USER_INPUT | The inputted values are wrong somehow                   |

### Environment variables

| Name                            | Description                                                            |
| ------------------------------- | ---------------------------------------------------------------------- |
| NODE_ENV_PORT                   | Default app port (default to 8885)                                     |
| NODE_ENV_JWT_SECRET             | JWT signing key                                                        |
| NODE_ENV_SQL_DB_USER            | Database user                                                          |
| NODE_ENV_SQL_DB_PWD             | Database password                                                      |
| NODE_ENV_SQL_DB_NAME            | Database DB name                                                       |
| NODE_ENV_SQL_DB_PORT            | Database DB port (optional)                                            |
| NODE_ENV_SQL_DB_HOST            | Database host (url or IP)                                              |
| NODE_ENV_SQL_DB_PREFIX          | Database table prefix (optional)                                       |
| NODE_ENV_EMAIL_HOST             | Email host                                                             |
| NODE_ENV_EMAIL_SECURE           | Email host is secure (boolean)                                         |
| NODE_ENV_EMAIL_REQUIRE_TLS      | Email requires TLS (boolean)                                           |
| NODE_ENV_EMAIL_PORT             | Email port (optional)                                                  |
| NODE_ENV_EMAIL_USER             | Email user                                                             |
| NODE_ENV_EMAIL_PWD              | Email password                                                         |
| NODE_ENV_URL_FRONTEND_CUSTOMER  | URL of the customer app                                                |
| NODE_ENV_URL_FRONTEND_STAFF     | URL of the staff app                                                   |
| NODE_ENV_URL_SERVER             | URL of the backend                                                     |
| AZURE_STORAGE_CONNECTION_STRING | Azure Storage connection string (optional), can use tblOptions instead |
| CEGID_API_USER                  | Cegid API username                                                     |
| CEGID_API_DOMAIN                | Cegid API domain                                                       |
| CEGID_API_PASSWORD              | Cegid API password                                                     |
| CEGID_API_URL                   | Cegid API base URL                                                     |
