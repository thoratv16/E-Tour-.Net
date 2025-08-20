using EtourProj.DTO;
using EtourProj.Models;
using System.Collections.Generic;

namespace EtourProj.Service
{
    public interface IDepartureService
    {
        Departure SaveDeparture(Departure departure);
        Departure? GetDepartureById(int id);
        List<Departure> GetAllDepartures();
        void DeleteDeparture(int id);
        List<DepartureDatesDTO> GetAllDepartureDates();
        List<NoOfDaysDTO> GetAllNoOfDays();
    }
}
