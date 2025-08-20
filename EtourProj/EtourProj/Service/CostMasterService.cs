using EtourProj.Models;
using EtourProj.Repository;

namespace EtourProj.Service
{
    public class CostMasterService : ICostMasterService
    {
        private readonly EtourDbContext _context;

        public CostMasterService(EtourDbContext context)
        {
            _context = context;
        }

        public CostMaster SaveCost(CostMaster costMaster)
        {
            _context.CostMasters.Add(costMaster);
            _context.SaveChanges();
            return costMaster;
        }

        public CostMaster? GetCostById(int id)
        {
            return _context.CostMasters
                           .FirstOrDefault(c => c.CostId == id);
        }

        public List<CostMaster> GetAllCosts()
        {
            return _context.CostMasters.ToList();
        }

        public CostMaster? FindByPackageMasterId(int packageId)
        {
            return _context.CostMasters
                           .FirstOrDefault(c => c.PackageId == packageId);
        }
    }
}
