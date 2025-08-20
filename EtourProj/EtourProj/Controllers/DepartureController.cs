using EtourProj.DTO;
using EtourProj.Models;
using EtourProj.Service;
using Microsoft.AspNetCore.Mvc;

namespace EtourProj.Controllers
{
    public class DepartureController : ControllerBase
    {
        private readonly IDepartureService _departureService;

        public DepartureController(IDepartureService departureService)
        {
            _departureService = departureService;
        }

        [HttpPost]
        public ActionResult<Departure> SaveDeparture([FromBody] Departure departure)
        {
            var createdDeparture = _departureService.SaveDeparture(departure);
            return CreatedAtAction(nameof(GetDepartureById), new { id = createdDeparture.DepartureId }, createdDeparture);
        }

        [HttpGet("{id}")]
        public ActionResult<Departure> GetDepartureById(int id)
        {
            var departure = _departureService.GetDepartureById(id);
            if (departure == null)
                return NotFound();
            return departure;
        }

        [HttpGet]
        public ActionResult<List<Departure>> GetAllDepartures()
        {
            return _departureService.GetAllDepartures();
        }

        [HttpDelete("{id}")]
        public IActionResult DeleteDeparture(int id)
        {
            _departureService.DeleteDeparture(id);
            return NoContent();
        }

        [HttpGet("dates")]
        public ActionResult<List<DepartureDatesDTO>> GetAllDepartureDates()
        {
            return _departureService.GetAllDepartureDates();
        }

        [HttpGet("days")]
        public ActionResult<List<NoOfDaysDTO>> GetAllNoOfDays()
        {
            return _departureService.GetAllNoOfDays();
        }
    }
}
