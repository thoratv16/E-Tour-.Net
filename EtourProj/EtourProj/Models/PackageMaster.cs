using EtourProj.Models.EtourProject.Models;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace EtourProj.Models
{
    [Table("packagemaster")]
    public class PackageMaster
    {
        [Key]
        [Column("package_id")]
        public int PackageId { get; set; }

        [Column("package_name")]
        public string PackageName { get; set; }

        [Column("package_info")]
        public string PackageInfo { get; set; }

        [Column("package_image_path")]
        public string PackageImagePath { get; set; }

        [Column("duration_days")]
        public int? DurationDays { get; set; }

        [Column("start_date")]
        public DateTime? StartDate { get; set; }

        [Column("end_date")]
        public DateTime? EndDate { get; set; }

        [ForeignKey("CategoryMaster")]
        [Column("ctg_master_id")]
        public int? CtgMasterId { get; set; }

        [JsonIgnore]
        public CategoryMaster Category { get; set; }
        [JsonIgnore]
        public ICollection<ItineraryMaster> Itineraries { get; set; }
        [JsonIgnore]
        public ICollection<CostMaster> Costs { get; set; }
        [JsonIgnore]
        public ICollection<Departure> Departures { get; set; }
        [JsonIgnore]
        public ICollection<BookingHeader> Bookings { get; set; }
    }
}
