using LicenseAPI.Repository;
using Microsoft.Data.SqlClient; 
using System.Data;

namespace p2pLicenseServer.Helper
{
    public class LicenseValidatorService
    {
        private readonly DbHelper _db;

        public LicenseValidatorService()
        {
            _db = new DbHelper();
        }

        public bool ValidateLicense(string licenseKey)
        {
            // Example: Call SP or run reader to validate
            using (var conn = _db.GetConnection())
            {
                var cmd = new SqlCommand("sp_ValidateLicense", conn);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@LicenseKey", licenseKey);

                using (var reader = cmd.ExecuteReader())
                {
                    if (reader.Read())
                    {
                        string status = reader["Status"].ToString();
                        DateTime expiry = Convert.ToDateTime(reader["ExpiryDate"]);

                        if (status == "Active" && expiry > DateTime.Now)
                            return true;
                    }
                }
            }
            return false;
        }
    }
}
