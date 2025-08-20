using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace EtourProj.Models
{
    [Table("payment_status")]
    public class PaymentStatus
    {
        [Key]
        [Column("payment_status_id")]
        public int PaymentStatusId { get; set; }

        [Column("package_name")]
        public string PackageName { get; set; }

        [Column("total_amount")]
        public double TotalAmount { get; set; }

        [Column("payment_status")]
        public PaymentStatusEnum PaymentStatusEnum { get; set; }

        [ForeignKey("BookingHeader")]
        [Column("booking_id")]
        public int? BookingId { get; set; }
        public BookingHeader Booking { get; set; }

        [ForeignKey("Customer")]
        [Column("cust_id")]
        public int? CustId { get; set; }
        public Customer Customer { get; set; }
    }
}
