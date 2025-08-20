using EtourProj.Models;

namespace EtourProj.Service
{
    public interface ICostMasterService
    {
        CostMaster SaveCost(CostMaster costMaster);
        CostMaster? GetCostById(int id);
        List<CostMaster> GetAllCosts();
        CostMaster? FindByPackageMasterId(int packageId);
    }
}
