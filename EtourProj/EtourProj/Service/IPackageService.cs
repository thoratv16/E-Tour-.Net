using EtourProj.Models;
using System.Collections.Generic;
using System.Threading.Tasks;
namespace EtourProj.Service
{
    public interface IPackageService
    {
        Task<List<PackageMaster>> GetPackagesByCategoryAsync(int ctgMasterId);
        Task<List<PackageMaster>> GetPackagesWithItinerariesByCategoryAsync(int ctgMasterId);
        Task<PackageMaster> GetPackageByIdAsync(int packageId);
        Task<PackageMaster> GetPackageWithItineraryByIdAsync(int packageId);
        Task<List<PackageMaster>> GetAllPackagesAsync();
    }
}
