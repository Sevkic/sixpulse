using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace project_api.Migrations
{
    /// <inheritdoc />
    public partial class Secondmigration : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "ActivityActivity");

            migrationBuilder.DropTable(
                name: "ActivityUser");

            migrationBuilder.CreateTable(
                name: "blockedActivities",
                columns: table => new
                {
                    FromActivityId = table.Column<long>(type: "bigint", nullable: false),
                    ToActivityId = table.Column<long>(type: "bigint", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_blockedActivities", x => new { x.FromActivityId, x.ToActivityId });
                    table.ForeignKey(
                        name: "FK_blockedActivities_activities_FromActivityId",
                        column: x => x.FromActivityId,
                        principalTable: "activities",
                        principalColumn: "ActivityId",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_blockedActivities_activities_ToActivityId",
                        column: x => x.ToActivityId,
                        principalTable: "activities",
                        principalColumn: "ActivityId",
                        onDelete: ReferentialAction.Cascade);
                })
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.CreateTable(
                name: "linkedActivites",
                columns: table => new
                {
                    FirstActivityId = table.Column<long>(type: "bigint", nullable: false),
                    SecondActivityId = table.Column<long>(type: "bigint", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_linkedActivites", x => new { x.FirstActivityId, x.SecondActivityId });
                    table.ForeignKey(
                        name: "FK_linkedActivites_activities_FirstActivityId",
                        column: x => x.FirstActivityId,
                        principalTable: "activities",
                        principalColumn: "ActivityId",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_linkedActivites_activities_SecondActivityId",
                        column: x => x.SecondActivityId,
                        principalTable: "activities",
                        principalColumn: "ActivityId",
                        onDelete: ReferentialAction.Cascade);
                })
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.CreateTable(
                name: "userActivities",
                columns: table => new
                {
                    UserId = table.Column<long>(type: "bigint", nullable: false),
                    ActivityId = table.Column<long>(type: "bigint", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_userActivities", x => new { x.UserId, x.ActivityId });
                    table.ForeignKey(
                        name: "FK_userActivities_activities_ActivityId",
                        column: x => x.ActivityId,
                        principalTable: "activities",
                        principalColumn: "ActivityId",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_userActivities_users_UserId",
                        column: x => x.UserId,
                        principalTable: "users",
                        principalColumn: "UserId",
                        onDelete: ReferentialAction.Cascade);
                })
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.CreateIndex(
                name: "IX_blockedActivities_ToActivityId",
                table: "blockedActivities",
                column: "ToActivityId");

            migrationBuilder.CreateIndex(
                name: "IX_linkedActivites_SecondActivityId",
                table: "linkedActivites",
                column: "SecondActivityId");

            migrationBuilder.CreateIndex(
                name: "IX_userActivities_ActivityId",
                table: "userActivities",
                column: "ActivityId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "blockedActivities");

            migrationBuilder.DropTable(
                name: "linkedActivites");

            migrationBuilder.DropTable(
                name: "userActivities");

            migrationBuilder.CreateTable(
                name: "ActivityActivity",
                columns: table => new
                {
                    BlockedActivitiesActivityId = table.Column<long>(type: "bigint", nullable: false),
                    LinkedActivitiesActivityId = table.Column<long>(type: "bigint", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ActivityActivity", x => new { x.BlockedActivitiesActivityId, x.LinkedActivitiesActivityId });
                    table.ForeignKey(
                        name: "FK_ActivityActivity_activities_BlockedActivitiesActivityId",
                        column: x => x.BlockedActivitiesActivityId,
                        principalTable: "activities",
                        principalColumn: "ActivityId",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_ActivityActivity_activities_LinkedActivitiesActivityId",
                        column: x => x.LinkedActivitiesActivityId,
                        principalTable: "activities",
                        principalColumn: "ActivityId",
                        onDelete: ReferentialAction.Cascade);
                })
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.CreateTable(
                name: "ActivityUser",
                columns: table => new
                {
                    UserActivitiesUserId = table.Column<long>(type: "bigint", nullable: false),
                    userActivitiesActivityId = table.Column<long>(type: "bigint", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ActivityUser", x => new { x.UserActivitiesUserId, x.userActivitiesActivityId });
                    table.ForeignKey(
                        name: "FK_ActivityUser_activities_userActivitiesActivityId",
                        column: x => x.userActivitiesActivityId,
                        principalTable: "activities",
                        principalColumn: "ActivityId",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_ActivityUser_users_UserActivitiesUserId",
                        column: x => x.UserActivitiesUserId,
                        principalTable: "users",
                        principalColumn: "UserId",
                        onDelete: ReferentialAction.Cascade);
                })
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.CreateIndex(
                name: "IX_ActivityActivity_LinkedActivitiesActivityId",
                table: "ActivityActivity",
                column: "LinkedActivitiesActivityId");

            migrationBuilder.CreateIndex(
                name: "IX_ActivityUser_userActivitiesActivityId",
                table: "ActivityUser",
                column: "userActivitiesActivityId");
        }
    }
}
