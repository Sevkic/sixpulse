using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace project_api.Migrations
{
    /// <inheritdoc />
    public partial class updatedActivity1 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "taskId",
                table: "UsersActivity",
                newName: "TaskId");

            migrationBuilder.RenameColumn(
                name: "projectId",
                table: "UsersActivity",
                newName: "projectIdId");

            migrationBuilder.CreateIndex(
                name: "IX_UsersActivity_projectIdId",
                table: "UsersActivity",
                column: "projectIdId");

            migrationBuilder.CreateIndex(
                name: "IX_UsersActivity_TaskId",
                table: "UsersActivity",
                column: "TaskId");

            migrationBuilder.AddForeignKey(
                name: "FK_UsersActivity_Project_projectIdId",
                table: "UsersActivity",
                column: "projectIdId",
                principalTable: "Project",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_UsersActivity_Tasks_TaskId",
                table: "UsersActivity",
                column: "TaskId",
                principalTable: "Tasks",
                principalColumn: "TaskId",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_UsersActivity_Project_projectIdId",
                table: "UsersActivity");

            migrationBuilder.DropForeignKey(
                name: "FK_UsersActivity_Tasks_TaskId",
                table: "UsersActivity");

            migrationBuilder.DropIndex(
                name: "IX_UsersActivity_projectIdId",
                table: "UsersActivity");

            migrationBuilder.DropIndex(
                name: "IX_UsersActivity_TaskId",
                table: "UsersActivity");

            migrationBuilder.RenameColumn(
                name: "TaskId",
                table: "UsersActivity",
                newName: "taskId");

            migrationBuilder.RenameColumn(
                name: "projectIdId",
                table: "UsersActivity",
                newName: "projectId");
        }
    }
}
