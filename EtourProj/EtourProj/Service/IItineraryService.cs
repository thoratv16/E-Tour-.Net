using EtourProj.DTO;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace EtourProj.Service
{
    public interface IItineraryService
    {
        Task<List<ItineraryMasterDto>> GetAllItinerariesAsync();
        Task<ItineraryMasterDto> GetItineraryByIdAsync(int id);
        Task<List<ItineraryMasterDto>> GetItinerariesByPackageAsync(int packageId);
    }
}
