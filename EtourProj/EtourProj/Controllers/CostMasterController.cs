using EtourProj.Models;
using EtourProj.Service;
using Microsoft.AspNetCore.Mvc;

namespace EtourProj.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CostMasterController : ControllerBase
    {
        private readonly ICostMasterService _costMasterService;

        public CostMasterController(ICostMasterService costMasterService)
        {
            _costMasterService = costMasterService;
        }

        // POST: api/CostMaster
        [HttpPost]
        public IActionResult SaveCost([FromBody] CostMaster costMaster)
        {
            if (costMaster == null)
                return BadRequest("Cost details cannot be null");

            var savedCost = _costMasterService.SaveCost(costMaster);
            return CreatedAtAction(nameof(GetCostById), new { id = savedCost.CostId }, savedCost);
        }

        // GET: api/CostMaster/{id}
        [HttpGet("{id}")]
        public IActionResult GetCostById(int id)
        {
            var cost = _costMasterService.GetCostById(id);
            if (cost == null)
                return NotFound($"No cost record found with ID {id}");

            return Ok(cost);
        }

        // GET: api/CostMaster
        [HttpGet]
        public IActionResult GetAllCosts()
        {
            List<CostMaster> costs = _costMasterService.GetAllCosts();
            return Ok(costs);  
        }

        // GET: api/CostMaster/package/{packageId}
        [HttpGet("package/{packageId}")]
        public IActionResult GetCostByPackageId(int packageId)
        {
            var cost = _costMasterService.FindByPackageMasterId(packageId);
            if (cost == null)
                return NotFound($"No cost found for package ID {packageId}");

            return Ok(cost);
        }
    }
}
