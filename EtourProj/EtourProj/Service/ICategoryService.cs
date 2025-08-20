using System.Collections.Generic;
using System.Threading.Tasks;
using EtourProj.Models;
using EtourProj.Models.EtourProject.Models;

namespace EtourProj.Service
{
    public interface ICategoryService
    {
        Task<List<CategoryMaster>> GetRootCategoriesAsync();
        Task<List<CategoryMaster>> GetSubcategoriesAsync(string parentName);
        Task<int> GetCategoryMasterIdByCtgIdAsync(string ctgId);
        Task<List<PackageMaster>> GetPackagesByCategoryMasterIdAsync(int ctgMasterId);
        Task<List<CategoryMaster>> GetSpecialCategoriesAsync();
    }
}
