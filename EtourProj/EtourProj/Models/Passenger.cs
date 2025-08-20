using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace EtourProj.Models
{
    [Table("passenger")]
    public class Passenger
    {
        [Key]
        [Column("pax_id")]
        public int PaxId { get; set; }

        [Column("pax_name")]
        public string PaxName { get; set; }

        [Column("pax_birthdate")]
        public DateTime? PaxBirthdate { get; set; }

        [Column("pax_age")]
        public int PaxAge { get; set; }

        [Column("pax_type")]
        public PaxType PaxType { get; set; }

        [Column("pax_amount")]
        public double PaxAmount { get; set; }

        [Column("gender")]
        public string Gender { get; set; }

        [ForeignKey("BookingHeader")]
        [Column("booking_id")]
        public int? BookingId { get; set; }

        [JsonIgnore]
        public BookingHeader BookingHeader { get; set; }

        [ForeignKey("Customer")]
        [Column("cust_id")]
        public int? CustId { get; set; }

        [JsonIgnore]
        public Customer Customer { get; set; }
    }
}
