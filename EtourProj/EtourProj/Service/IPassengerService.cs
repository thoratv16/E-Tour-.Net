using EtourProj.Models;
using EtourProj.Models.DTOs;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace EtourProj.Services
{
    public interface IPassengerService
    {
        Task<Passenger> SavePassengerAsync(Passenger passenger);
        Task<Passenger> SavePassengerWithCustomerAsync(int custId, Passenger passenger);
        Task<List<Passenger>> GetAllPassengersAsync();
        Task<Passenger> GetPassengerByIdAsync(int id);
        Task DeletePassengerAsync(int id);
    }
}