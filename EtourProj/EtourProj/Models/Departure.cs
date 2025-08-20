using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace EtourProj.Models
{
    [Table("departure")]
    public class Departure
    {
        [Key]
        [Column("departure_id")]
        public int DepartureId { get; set; }

        [Column("depart_date")]
        public DateTime? DepartDate { get; set; }

        [Column("end_date")]
        public DateTime? EndDate { get; set; }

        [Column("no_of_days")]
        public int? NoOfDays { get; set; }

        [ForeignKey("PackageMaster")]
        [Column("package_id")]
        public int? PackageId { get; set; }

        public PackageMaster PackageMaster { get; set; }

        public ICollection<BookingHeader> Bookings { get; set; }
    }
}
