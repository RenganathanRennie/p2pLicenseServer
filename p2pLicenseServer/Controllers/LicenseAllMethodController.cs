using Microsoft.AspNetCore.Mvc;
using p2pLicenseServer.Repos;
using System.Data;
using static p2pLicenseServer.Models.LicenseModels;

namespace p2pLicenseServer.Controllers
{
    [ApiController]
    public class LicenseAllMethodController : ControllerBase
    {
        private readonly LicenseRepos _repo;

        public LicenseAllMethodController(LicenseRepos repo)
        {
            _repo = repo;
        }

        // ---------- APP ----------
        [HttpGet("apps")]
        public IActionResult GetApps(int? id = null)
        {
            DataTable dt = _repo.GetApp(id);
            return Ok(dt);
        }

        [HttpPost("apps")]
        public IActionResult SaveApp([FromBody] AppModel app)
        {
            int result = _repo.SaveApp(app);
            return Ok(new { Success = result > 0 });
        }

        // ---------- USER ----------
        [HttpGet("users")]
        public IActionResult GetUsers(int? id = null)
        {
            DataTable dt = _repo.GetUser(id);
            return Ok(dt);
        }

        [HttpPost("users")]
        public IActionResult SaveUser([FromBody] UserAccountModel user)
        {
            int result = _repo.SaveUser(user);
            return Ok(new { Success = result > 0 });
        }

        // ---------- LICENSE ----------
        [HttpGet("licenses")]
        public IActionResult GetLicenses(int? licenseId = null, int? userId = null, int? appId = null)
        {
            DataTable dt = _repo.GetLicense(licenseId, userId, appId);
            return Ok(dt);
        }

        [HttpPost("licenses")]
        public IActionResult SaveLicense([FromBody] LicenseModel license)
        {
            int result = _repo.SaveLicense(license);
            return Ok(new { Success = result > 0 });
        }

        // ---------- VALIDATION ----------
        [HttpGet("validations")]
        public IActionResult GetValidations(int? licenseId = null)
        {
            DataTable dt = _repo.GetValidationLogs(licenseId);
            return Ok(dt);
        }

        [HttpPost("validations")]
        public IActionResult InsertValidation([FromBody] LicenseValidationModel log)
        {
            int result = _repo.InsertValidationLog(log);
            return Ok(new { Success = result > 0 });
        }

        // ---------- RENEWAL ----------
        [HttpGet("renewals")]
        public IActionResult GetRenewals(int? licenseId = null)
        {
            DataTable dt = _repo.GetRenewalHistory(licenseId);
            return Ok(dt);
        }

        [HttpPost("renewals")]
        public IActionResult InsertRenewal([FromBody] LicenseRenewalModel renewal)
        {
            int result = _repo.InsertRenewal(renewal);
            return Ok(new { Success = result > 0 });
        }
        [HttpPost("RenewOrDeactivate")]
        public IActionResult RenewOrDeactivate([FromBody] LicenseRenewalModel model)
        {
            var result = _repo.InsertRenewal(model);
            return Ok(result);
        }
    }
}

