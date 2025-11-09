namespace p2pLicenseServer.Constants
{
    public static class StoredProcedures
    {
        public const string GetApp = "usp_App_Get";
        public const string UpsertApp = "usp_App_InsertOrUpdate";

        public const string GetUser = "usp_UserAccount_Get";
        public const string UpsertUser = "usp_UserAccount_InsertOrUpdate";

        public const string GetLicense = "usp_License_Get";
        public const string UpsertLicense = "usp_License_InsertOrUpdate";

        public const string GetValidationLog = "usp_LicenseValidationLog_Get";
        public const string InsertValidationLog = "usp_LicenseValidationLog_Insert";

        public const string GetRenewalHistory = "usp_LicenseRenewalHistory_Get";
        public const string InsertRenewalHistory = "usp_LicenseRenewalHistory_Insert";
    }
}
