using LicenseAPI.Repository;
using Microsoft.Data.SqlClient;
using p2pLicenseServer.Constants;
using System.Data;
using static p2pLicenseServer.Models.LicenseModels;

namespace p2pLicenseServer.Repos
{
    public class LicenseRepos
    {
        private readonly DbHelper _db;

        public LicenseRepos(DbHelper db)
        {
            _db = db;
        }

        // ---------- APP ----------
        public DataTable GetApp(int? appId = null)
        {
            SqlParameter[] p = { new("@AppId", appId ?? (object)DBNull.Value) };
            return _db.ExecuteDataTable(StoredProcedures.GetApp, p);
        }

        public int SaveApp(AppModel app)
        {
            SqlParameter[] p =
            {
                new("@AppId", app.AppId ?? (object)DBNull.Value),
                new("@AppName", app.AppName),
                new("@IsActive", app.IsActive)
            };
            var res= _db.ExecuteScalar(StoredProcedures.UpsertApp, p);
            return Convert.ToInt32(res);
        }

        // ---------- USER ----------
        public DataTable GetUser(int? userId = null)
        {
            SqlParameter[] p = { new("@UserId", userId ?? (object)DBNull.Value) };
            return _db.ExecuteDataTable(StoredProcedures.GetUser, p);
        }

        public int SaveUser(UserAccountModel user)
        {
            SqlParameter[] p =
            {
                new("@UserId", user.UserId ?? (object)DBNull.Value),
                new("@UserName", user.UserName),
                new("@Email", user.Email),
                new("@PasswordHash", user.PasswordHash),
                new("@IsActive", user.IsActive)
            };
            var res = _db.ExecuteScalar(StoredProcedures.UpsertUser, p);
            return Convert.ToInt32(res);          
        }

        // ---------- LICENSE ----------
        public DataTable GetLicense(int? licenseId = null, int? userId = null, int? appId = null)
        {
            SqlParameter[] p =
            {
                new("@LicenseId", licenseId ?? (object)DBNull.Value),
                new("@UserId", userId ?? (object)DBNull.Value),
                new("@AppId", appId ?? (object)DBNull.Value)
            };
            return _db.ExecuteDataTable(StoredProcedures.GetLicense, p);
        }

        public int SaveLicense(LicenseModel lic)
        {
            SqlParameter[] p =
            {
                new("@LicenseId", lic.LicenseId ?? (object)DBNull.Value),
                new("@LicenseKey", lic.LicenseKey),
                new("@AppId", lic.AppId),
                new("@UserId", lic.UserId),
                new("@ExpiryDate", lic.ExpiryDate),
                new("@Status", lic.Status),
                new("@MaxUsers", lic.MaxUsers)
            };            
            var res = _db.ExecuteScalar(StoredProcedures.UpsertLicense, p);
            return Convert.ToInt32(res);
        }

        // ---------- VALIDATION LOG ----------
        public DataTable GetValidationLogs(int? licenseId = null)
        {
            SqlParameter[] p = { new("@LicenseId", licenseId ?? (object)DBNull.Value) };
            return _db.ExecuteDataTable(StoredProcedures.GetValidationLog, p);
        }

        public int InsertValidationLog(LicenseValidationModel v)
        {
            SqlParameter[] p =
            {
                new("@LicenseId", v.LicenseId),
                new("@ValidationResult", v.ValidationResult),
                new("@ValidationSource", v.ValidationSource ?? (object)DBNull.Value),
                new("@Notes", v.Notes ?? (object)DBNull.Value)
            };
            var res = _db.ExecuteScalar(StoredProcedures.InsertValidationLog, p);
            return Convert.ToInt32(res);
          
        }

        // ---------- RENEWAL ----------
        public DataTable GetRenewalHistory(int? licenseId = null)
        {
            SqlParameter[] p = { new("@LicenseId", licenseId ?? (object)DBNull.Value) };
            return _db.ExecuteDataTable(StoredProcedures.GetRenewalHistory, p);
        }

        public int InsertRenewal(LicenseRenewalModel r)
        {
            SqlParameter[] p =
            {
                new("@LicenseId", r.LicenseId),
                new("@ActionType", r.ActionType),
                new("@PreviousExpiryDate", r.PreviousExpiryDate ?? (object)DBNull.Value),
                new("@NewExpiryDate", r.NewExpiryDate ?? (object)DBNull.Value),
                new("@PerformedBy", r.PerformedBy ?? (object)DBNull.Value)
            };
            var res = _db.ExecuteScalar(StoredProcedures.InsertRenewalHistory, p);
            return Convert.ToInt32(res); 
        }

        
    }
}
