namespace p2pLicenseServer.Models
{
    public class LicenseModels
    {
        public class LicenseModel
        {
            public int? LicenseId { get; set; }
            public string LicenseKey { get; set; } = string.Empty;
            public int AppId { get; set; }
            public int UserId { get; set; }
            public DateTime ExpiryDate { get; set; }
            public string Status { get; set; } = "Active";
            public int MaxUsers { get; set; }
        }
        public class AppModel
        {
            public int? AppId { get; set; }
            public string AppName { get; set; } = string.Empty;
            public bool IsActive { get; set; } = true;
            public DateTime? CreatedOn { get; set; }
        }
        public class UserAccountModel
        {
            public int? UserId { get; set; }
            public string UserName { get; set; } = string.Empty;
            public string Email { get; set; } = string.Empty;
            public string PasswordHash { get; set; } = string.Empty;  // Store hashed password
            public bool IsActive { get; set; } = true;
            public DateTime? CreatedOn { get; set; }
        }
         
        public class LicenseValidationModel
        {
            public int? ValidationId { get; set; }
            public int LicenseId { get; set; }
            public DateTime? ValidationDate { get; set; } = DateTime.Now;
            public string ValidationResult { get; set; } = string.Empty;  // Success / Expired / Invalid
            public string? ValidationSource { get; set; }                 // e.g., DeviceId or API caller
            public string? Notes { get; set; }
        }
        public class LicenseRenewalModel
        {
            public int? RenewalId { get; set; }
            public int LicenseId { get; set; }
            public string ActionType { get; set; } = string.Empty; // Renewed / Deactivated
            public DateTime? ActionDate { get; set; } = DateTime.Now;
            public DateTime? PreviousExpiryDate { get; set; }
            public DateTime? NewExpiryDate { get; set; }
            public int? PerformedBy { get; set; } // UserId who performed the action
        }
    }
}
