using EtourProj.DTO;
using EtourProj.Models;
using EtourProj.Repository;

namespace EtourProj.Service
{
    public class DepartureService : IDepartureService
    {
        private readonly EtourDbContext _context;

        public DepartureService(EtourDbContext context)
        {
            _context = context;
        }

        public Departure SaveDeparture(Departure departure)
        {
            _context.Departures.Add(departure);
            _context.SaveChanges();
            return departure;
        }

        public Departure? GetDepartureById(int id)
        {
            return _context.Departures.FirstOrDefault(d => d.DepartureId == id);
        }

        public List<Departure> GetAllDepartures()
        {
            return _context.Departures.ToList();
        }

        public void DeleteDeparture(int id)
        {
            var departure = _context.Departures.FirstOrDefault(d => d.DepartureId == id);
            if (departure != null)
            {
                _context.Departures.Remove(departure);
                _context.SaveChanges();
            }
        }

        public List<DepartureDatesDTO> GetAllDepartureDates()
        {
            return _context.Departures
                .Select(d => new DepartureDatesDTO
                {
                    DepartureId = d.DepartureId,
                    DepartDate = d.DepartDate,
                    EndDate = d.EndDate
                })
                .ToList();
        }

        public List<NoOfDaysDTO> GetAllNoOfDays()
        {
            return _context.Departures
                .Select(d => new NoOfDaysDTO
                {
                    DepartureId = d.DepartureId,
                    NoOfDays = d.NoOfDays
                })
                .ToList();
        }
    }
}
