using EtourProj.Models;
using EtourProj.Repository;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using EtourProj.DTO;
using EtourProj.DTOs;

namespace EtourProj.Service
{
    public class ItineraryService : IItineraryService
    {
        private readonly EtourDbContext _context;

        public ItineraryService(EtourDbContext context)
        {
            _context = context;
        }

        public async Task<List<ItineraryMasterDto>> GetAllItinerariesAsync()
        {
            var itineraries = await _context.ItineraryMasters
                .Include(i => i.PackageMaster)
                .ToListAsync();

            return itineraries.Select(MapToDto).ToList();
        }

        public async Task<ItineraryMasterDto> GetItineraryByIdAsync(int id)
        {
            var itinerary = await _context.ItineraryMasters
                .Include(i => i.PackageMaster)
                .FirstOrDefaultAsync(i => i.ItineraryId == id);

            if (itinerary == null)
                throw new KeyNotFoundException($"Itinerary not found with id {id}");

            return MapToDto(itinerary);
        }

        public async Task<List<ItineraryMasterDto>> GetItinerariesByPackageAsync(int packageId)
        {
            var itineraries = await _context.ItineraryMasters
                .Include(i => i.PackageMaster)
                .Where(i => i.PackageMaster.PackageId == packageId)
                .OrderBy(i => i.DayNo)
                .ToListAsync();

            if (!itineraries.Any())
                throw new KeyNotFoundException($"No itineraries found for package id {packageId}");

            return itineraries.Select(MapToDto).ToList();
        }

        private ItineraryMasterDto MapToDto(ItineraryMaster i)
        {
            return new ItineraryMasterDto
            {
                ItineraryId = i.ItineraryId,
                DayNo = i.DayNo,
                DetailHeader = i.DetailHeader,
                DayDetail = i.DayDetail,
                PackageId = i.PackageId,
                Package = i.PackageMaster == null ? null : new PackageMasterDto
                {
                    PackageId = i.PackageMaster.PackageId,
                    PackageName = i.PackageMaster.PackageName,
                    PackageInfo = i.PackageMaster.PackageInfo,
                    PackageImagePath = i.PackageMaster.PackageImagePath,
                    DurationDays = i.PackageMaster.DurationDays,
                    StartDate = i.PackageMaster.StartDate,
                    EndDate = i.PackageMaster.EndDate,
                    CtgMasterId = i.PackageMaster.CtgMasterId
                }
            };
        }
    }
}
