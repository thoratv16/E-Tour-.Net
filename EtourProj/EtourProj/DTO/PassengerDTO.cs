using System;
using System.ComponentModel.DataAnnotations;

namespace EtourProj.Models.DTOs
{
    public class PassengerDTO
    {
        public int PaxId { get; set; }

        [Required]
        public string PaxName { get; set; }

        public DateTime? PaxBirthdate { get; set; }

        [Range(0, 120)]
        public int PaxAge { get; set; }

        [Required]
        public string PaxType { get; set; } // store enum as string for ease

        public double PaxAmount { get; set; }

        [Required]
        public int CustId { get; set; }

        public int? BookingId { get; set; }
    }
}