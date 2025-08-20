using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace EtourProj.Models
{
    [Table("bookingheader")]
    public class BookingHeader
    {
        [Key]
        [Column("booking_id")]
        public int BookingId { get; set; }

        [Column("booking_date")]
        public DateTime? BookingDate { get; set; }

        [Column("no_of_pax")]
        public int NoOfPax { get; set; }

        [Column("tour_amount")]
        public double TourAmount { get; set; }

        [Column("taxes")]
        public double Taxes { get; set; }

        [Column("total_amount")]
        public double TotalAmount { get; set; }

        [Column("payment_status")]
        public string PaymentStatus { get; set; }

        [ForeignKey("Customer")]
        [Column("cust_id")]
        public int? CustId { get; set; }
        public Customer Customer { get; set; }

        [ForeignKey("PackageMaster")]
        [Column("package_id")]
        public int? PackageId { get; set; }
        public PackageMaster PackageMaster { get; set; }

        [ForeignKey("Departure")]
        [Column("departure_id")]
        public int? DepartureId { get; set; }
        public Departure Departure { get; set; }

        [JsonIgnore]
        public ICollection<Passenger> Passengers { get; set; }

        public ICollection<PaymentStatus> PaymentStatuses { get; set; }
    }
}
