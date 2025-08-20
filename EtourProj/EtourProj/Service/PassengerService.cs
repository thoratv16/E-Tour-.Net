using EtourProj.Models;
using EtourProj.Repository;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace EtourProj.Services
{
    public class PassengerService : IPassengerService
    {
        private readonly EtourDbContext _context;

        public PassengerService(EtourDbContext context)
        {
            _context = context;
        }

        public async Task<Passenger> SavePassengerAsync(Passenger passenger)
        {
            _context.Passengers.Add(passenger);
            await _context.SaveChangesAsync();
            return passenger;
        }

        public async Task<Passenger> SavePassengerWithCustomerAsync(int custId, Passenger passenger)
        {
            // Find the customer by ID
            var customer = await _context.Customers.FindAsync(custId);
            if (customer == null)
                throw new Exception($"Customer not found with ID: {custId}");

            passenger.Customer = customer;

            // If BookingId is provided, find and assign the BookingHeader entity
            if (passenger.BookingId.HasValue)
            {
                var booking = await _context.BookingHeaders.FindAsync(passenger.BookingId.Value);
                if (booking == null)
                    throw new Exception($"Booking not found with ID: {passenger.BookingId.Value}");

                passenger.BookingHeader = booking;
            }

            // Add passenger and save changes
            _context.Passengers.Add(passenger);
            await _context.SaveChangesAsync();

            return passenger;
        }


        public async Task<List<Passenger>> GetAllPassengersAsync()
        {
            return await _context.Passengers
                .Include(p => p.Customer)
                .Include(p => p.BookingHeader)
                .ToListAsync();
        }

        public async Task<Passenger> GetPassengerByIdAsync(int id)
        {
            return await _context.Passengers
                .Include(p => p.Customer)
                .Include(p => p.BookingHeader)
                .FirstOrDefaultAsync(p => p.PaxId == id);
        }

        public async Task DeletePassengerAsync(int id)
        {
            var passenger = await _context.Passengers.FindAsync(id);
            if (passenger != null)
            {
                _context.Passengers.Remove(passenger);
                await _context.SaveChangesAsync();
            }
        }
    }
}