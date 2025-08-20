using EtourProj.Models;
using EtourProj.Repository;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;

namespace EtourProj.Service
{
    public class PackageService : IPackageService
    {
        private readonly EtourDbContext _context;

        public PackageService(EtourDbContext context)
        {
            _context = context;
        }

        public async Task<List<PackageMaster>> GetPackagesByCategoryAsync(int ctgMasterId)
        {
            return await _context.PackageMasters
                .Where(p => p.Category.CtgMasterId == ctgMasterId)
                .ToListAsync();
        }

        public async Task<List<PackageMaster>> GetPackagesWithItinerariesByCategoryAsync(int ctgMasterId)
        {
            return await _context.PackageMasters
                .Include(p => p.Itineraries)
                .Where(p => p.Category.CtgMasterId == ctgMasterId)
                .ToListAsync();
        }

        public async Task<PackageMaster> GetPackageByIdAsync(int packageId)
        {
            var package = await _context.PackageMasters
                .FirstOrDefaultAsync(p => p.PackageId == packageId);

            if (package == null)
                throw new KeyNotFoundException($"Package not found with id {packageId}");

            return package;
        }

        public async Task<List<PackageMaster>> GetAllPackagesAsync()
        {
            return await _context.PackageMasters.ToListAsync();
        }

        public async Task<PackageMaster> GetPackageWithItineraryByIdAsync(int packageId)
        {
            var package = await _context.PackageMasters
                .Include(p => p.Itineraries)
                .FirstOrDefaultAsync(p => p.PackageId == packageId);

            if (package == null)
                throw new KeyNotFoundException($"Package not found with id {packageId}");

            return package;
        }
    }
}
