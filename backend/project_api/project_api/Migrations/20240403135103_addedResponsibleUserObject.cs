using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace project_api.Migrations
{
    /// <inheritdoc />
    public partial class addedResponsibleUserObject : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<long>(
                name: "ResponsibleUserId",
                table: "Tasks",
                type: "bigint",
                nullable: true);

            migrationBuilder.CreateIndex(
                name: "IX_Tasks_ResponsibleUserId",
                table: "Tasks",
                column: "ResponsibleUserId");

            migrationBuilder.AddForeignKey(
                name: "FK_Tasks_User_ResponsibleUserId",
                table: "Tasks",
                column: "ResponsibleUserId",
                principalTable: "User",
                principalColumn: "UserId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Tasks_User_ResponsibleUserId",
                table: "Tasks");

            migrationBuilder.DropIndex(
                name: "IX_Tasks_ResponsibleUserId",
                table: "Tasks");

            migrationBuilder.DropColumn(
                name: "ResponsibleUserId",
                table: "Tasks");
        }
    }
}
