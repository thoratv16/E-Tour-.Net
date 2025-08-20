using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
//using EtourProj.Data;
using EtourProj.Models;
using EtourProj.Models.EtourProject.Models;
using EtourProj.Repository;
using Microsoft.EntityFrameworkCore;
namespace EtourProj.Service
{
    public class CategoryService : ICategoryService
    {
        private readonly EtourDbContext _context;

        public CategoryService(EtourDbContext context)
        {
            _context = context;
        }

        public async Task<List<CategoryMaster>> GetRootCategoriesAsync()
        {
            return await _context.CategoryMasters
                .Where(c => c.SubCtgName == null && c.Flag == false)
                .ToListAsync(); 
        }



        //public async Task<List<CategoryMaster>> GetRootCategoriesAsync()
        //{
        //    return await _context.CategoryMasters
        //        .Where(c => (c.CtgId == "DOM" || c.CtgId == "INT") && c.Flag == false)
        //        .ToListAsync();
        //}


        public async Task<List<CategoryMaster>> GetSubcategoriesAsync(string parentName)
        {
            return await _context.CategoryMasters
                .Where(c => c.SubCtgName == parentName && c.Flag == false)
                .ToListAsync();
        }

        public async Task<int> GetCategoryMasterIdByCtgIdAsync(string ctgId)
        {
            var category = await _context.CategoryMasters
                .FirstOrDefaultAsync(c => c.CtgId == ctgId);

            if (category == null)
                throw new KeyNotFoundException($"Category not found: {ctgId}");

            return category.CtgMasterId;
        }

        public async Task<List<PackageMaster>> GetPackagesByCategoryMasterIdAsync(int ctgMasterId)
        {
            return await _context.PackageMasters
                .Where(p => p.Category.CtgMasterId == ctgMasterId)
                .ToListAsync();
        }

        public async Task<List<CategoryMaster>> GetSpecialCategoriesAsync()
        {
            return await _context.CategoryMasters
                .Where(c => c.Flag == true)
                .ToListAsync();
        }
    }
}
