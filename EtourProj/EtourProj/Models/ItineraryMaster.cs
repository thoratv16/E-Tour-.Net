using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace EtourProj.Models
{
    [Table("itinerarymaster")]
    public class ItineraryMaster
    {
        [Key]
        [Column("itinerary_id")]
        public int ItineraryId { get; set; }

        [Column("day_no")]
        public int? DayNo { get; set; }

        [Column("detail_header")]
        public string DetailHeader { get; set; }

        [Column("day_detail")]
        public string DayDetail { get; set; }

        [ForeignKey("PackageMaster")]
        [Column("package_id")]
        public int? PackageId { get; set; }

        public PackageMaster PackageMaster { get; set; }
    }
}
