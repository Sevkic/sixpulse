using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace project_api.Migrations
{
    /// <inheritdoc />
    public partial class comments : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Comment_User_UserId",
                table: "Comment");

            migrationBuilder.DropForeignKey(
                name: "FK_ProjectTaskStatus_TaskStatus_TaskStatusId",
                table: "ProjectTaskStatus");

            migrationBuilder.DropIndex(
                name: "IX_ProjectTaskStatus_TaskStatusId",
                table: "ProjectTaskStatus");

            migrationBuilder.DropIndex(
                name: "IX_Comment_UserId",
                table: "Comment");

            migrationBuilder.DropColumn(
                name: "TaskStatusId",
                table: "ProjectTaskStatus");

            migrationBuilder.AddColumn<bool>(
                name: "Deleted",
                table: "Comment",
                type: "tinyint(1)",
                nullable: false,
                defaultValue: false);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Deleted",
                table: "Comment");

            migrationBuilder.AddColumn<long>(
                name: "TaskStatusId",
                table: "ProjectTaskStatus",
                type: "bigint",
                nullable: true);

            migrationBuilder.CreateIndex(
                name: "IX_ProjectTaskStatus_TaskStatusId",
                table: "ProjectTaskStatus",
                column: "TaskStatusId");

            migrationBuilder.CreateIndex(
                name: "IX_Comment_UserId",
                table: "Comment",
                column: "UserId");

            migrationBuilder.AddForeignKey(
                name: "FK_Comment_User_UserId",
                table: "Comment",
                column: "UserId",
                principalTable: "User",
                principalColumn: "UserId",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_ProjectTaskStatus_TaskStatus_TaskStatusId",
                table: "ProjectTaskStatus",
                column: "TaskStatusId",
                principalTable: "TaskStatus",
                principalColumn: "Id");
        }
    }
}
