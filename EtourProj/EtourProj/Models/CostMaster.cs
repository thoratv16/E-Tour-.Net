using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace EtourProj.Models
{
    [Table("costmaster")]
    public class CostMaster
    {
        [Key]
        [Column("cost_id")]
        public int CostId { get; set; }

        [Column("twin_person_cost")]
        public double TwinSharingCost { get; set; }

        [Column("single_person_cost")]
        public double SinglePersonCost { get; set; }

        [Column("extra_person_cost")]
        public double ExtraPersonCost { get; set; }

        [Column("child_with_bed")]
        public double ChildWithBed { get; set; }

        [Column("child_without_bed")]
        public double ChildWithoutBed { get; set; }

        [ForeignKey("PackageMaster")]
        [Column("package_id")]
        public int? PackageId { get; set; }

        public PackageMaster PackageMaster { get; set; }
    }
}
