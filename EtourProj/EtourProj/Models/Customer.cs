using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace EtourProj.Models
{
    [Table("customer")]
    public class Customer
    {
        [Key]
        [Column("cust_id")]
        public int CustId { get; set; }

        [Column("cust_first_name")]
        [MaxLength(80)]
        public string CustFirstName { get; set; }

        [Column("cust_last_name")]
        [MaxLength(80)]
        public string CustLastName { get; set; }

        [Column("cust_email")]
        [MaxLength(80)]
        public string CustEmail { get; set; }

        [Column("cust_phone")]
        [MaxLength(15)]
        public string CustPhone { get; set; }

        [Column("cust_dob")]
        public DateTime? CustDob { get; set; }

        [Column("cust_gender")]
        [MaxLength(10)]
        public string CustGender { get; set; }

        [Column("cust_address")]
        public string CustAddress { get; set; }

        [Column("cust_city")]
        public string CustCity { get; set; }

        [Column("cust_state")]
        public string CustState { get; set; }

        [Column("cust_pincode")]
        public string CustPincode { get; set; }

        [Column("cust_created_at")]
        public DateTime? CustCreatedAt { get; set; }

        [ForeignKey("Authentication")]
        [Column("auth_id")]
        public int? AuthId { get; set; }

        [JsonIgnore]
        public Authentication? Authentication { get; set; }

        [JsonIgnore]
        public ICollection<BookingHeader>? Bookings { get; set; }

        [JsonIgnore]
        public ICollection<PaymentStatus>? Payments { get; set; }

        [JsonIgnore]
        public ICollection<Passenger>? Passengers { get; set; }
    }
}
