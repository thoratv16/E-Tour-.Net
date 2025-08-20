using EtourProj.Models;
using EtourProj.Models.DTOs;
using EtourProj.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace EtourProj.Controllers
{
    [ApiController]
    [Route("api/passengers")]
    public class PassengerController : ControllerBase
    {
        private readonly IPassengerService _passengerService;

        public PassengerController(IPassengerService passengerService)
        {
            _passengerService = passengerService;
        }

        [HttpPost]
        [AllowAnonymous]
        public async Task<ActionResult<Passenger>> CreatePassenger([FromBody] PassengerDTO dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var passenger = new Passenger
            {
                PaxName = dto.PaxName,
                PaxBirthdate = dto.PaxBirthdate,
                PaxAge = dto.PaxAge,
                PaxType = Enum.Parse<PaxType>(dto.PaxType, ignoreCase: true),
                PaxAmount = dto.PaxAmount,
                CustId = dto.CustId,
                BookingId = dto.BookingId
            };

            try
            {
                var saved = await _passengerService.SavePassengerWithCustomerAsync(dto.CustId, passenger);
                return Ok(saved);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet]
        public async Task<ActionResult<List<Passenger>>> GetAllPassengers()
        {
            var passengers = await _passengerService.GetAllPassengersAsync();
            return Ok(passengers);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Passenger>> GetPassengerById(int id)
        {
            var passenger = await _passengerService.GetPassengerByIdAsync(id);
            if (passenger == null)
                return NotFound();

            return Ok(passenger);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeletePassenger(int id)
        {
            await _passengerService.DeletePassengerAsync(id);
            return NoContent();
        }
    }
}