<template>
  <el-container>
    <!-- <el-header>Header</el-header> -->
    <el-header style="font-size: 40px; background-color: rgb(238, 241, 246); display: flex; justify-content: space-between; align-items: center;">
      <span>Quiz后台管理</span>
      <el-button type="danger" size="mini" @click="logout">退出</el-button>
    </el-header>
    <el-container>
      <el-aside width="200px" style="background-color: rgb(238, 241, 246)">
        <!-- 加了 router 属性和 default-active，用于路由跳转和菜单高亮 -->
        <el-menu :default-openeds="['1']" :default-active="$route.path" router>
          <el-submenu index="1">
            <template slot="title">
              <i class="el-icon-setting"></i>管理选项
            </template>
            <el-menu-item-group>
              <template slot="title">用户与题目</template>
              <el-menu-item index="/user">用户管理</el-menu-item>
              <el-menu-item index="/question">题目管理</el-menu-item>
            </el-menu-item-group>

            <!-- <el-menu-item-group title="分组2">
              <el-menu-item index="1-3">选项3</el-menu-item>
            </el-menu-item-group>
            <el-submenu index="1-4">
              <template slot="title">选项4</template>
              <el-menu-item index="1-4-1">选项4-1</el-menu-item>
            </el-submenu> -->
          </el-submenu>

          <!-- <el-submenu index="2">
            <template slot="title"><i class="el-icon-menu"></i>导航二</template>
            <el-menu-item-group>
              <template slot="title">分组一</template>
              <el-menu-item index="2-1">选项1</el-menu-item>
              <el-menu-item index="2-2">选项2</el-menu-item>
            </el-menu-item-group>
            <el-menu-item-group title="分组2">
              <el-menu-item index="2-3">选项3</el-menu-item>
            </el-menu-item-group>
            <el-submenu index="2-4">
              <template slot="title">选项4</template>
              <el-menu-item index="2-4-1">选项4-1</el-menu-item>
            </el-submenu>
          </el-submenu> -->
        </el-menu>
      </el-aside>

      <el-main>
        <!-- 顶部的查询表单 -->
        <el-form :inline="true" :model="formInline" class="demo-form-inline" @submit.native.prevent="onSearch">
          <el-form-item label="用户名">
            <el-input v-model="formInline.keyword" placeholder="请输入用户名关键词"></el-input>
          </el-form-item>
          <!-- <el-form-item label="活动区域">
            <el-select v-model="formInline.region" placeholder="活动区域">
              <el-option label="区域一" value="shanghai"></el-option>
              <el-option label="区域二" value="beijing"></el-option>
            </el-select>
          </el-form-item> -->
          <el-form-item>
            <el-button type="primary" @click="onSearch">查询</el-button>
          </el-form-item>
          <!-- 恢复：添加用户按钮 -->
          <el-form-item>
            <el-button type="success" @click="onAddNewUser">添加用户</el-button>
          </el-form-item>
        </el-form>

        <!-- 显示的table -->
        <el-table :data="tableData" style="width: 100%">

          <el-table-column label="序号id" width="100">
            <template slot-scope="scope">
              <span>{{ scope.row.id }}</span>
            </template>
          </el-table-column>

          <el-table-column label="添加日期" width="240">
            <template slot-scope="scope">
              <i class="el-icon-time"></i>
              <span style="margin-left: 10px">{{ formatDate(scope.row.updateTime) }}</span>
            </template>
          </el-table-column>

          <el-table-column label="用户名" width="180">
            <template slot-scope="scope">
              <span style="margin-left: 10px">{{ scope.row.userName }}</span>
            </template>
          </el-table-column>

          <!--<el-table-column label="姓名" width="180">
            <template slot-scope="scope">
              <el-popover trigger="hover" placement="top">
                <p>姓名：{{ scope.row.name }}</p>
                <p>住址：{{ scope.row.address }}</p>
                <div slot="reference" class="name-wrapper">
                  <el-tag size="medium">{{ scope.row.name }}</el-tag>
                </div>
              </el-popover>
            </template>
          </el-table-column> -->


          <el-table-column label="操作">
            <template slot-scope="scope">
              <el-button size="mini" @click="handleEdit(scope.$index, scope.row)">编辑</el-button>
              <el-button size="mini" type="danger" @click="handleDelete(scope.$index, scope.row)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>

        <br />
        <!-- 分页 -->
        <el-pagination
          background
          layout="prev, pager, next"
          :page-size="pageSize"
          :total="total"
          :current-page="currentPage"
          @current-change="handlePageChange"
        >
        </el-pagination>

        <!-- 弹出的添加/编辑用户的会话框 -->
        <el-dialog :title="isEdit ? '编辑用户' : '添加新用户'" :visible.sync="dialogFormVisible" width="460px">
          <el-form :model="form">
            <el-form-item label="用户名" :label-width="formLabelWidth">
              <el-input v-model="form.username" placeholder="仅限字母和数字" autocomplete="off"></el-input>
            </el-form-item>
            <el-form-item v-if="isEdit" label="角色" :label-width="formLabelWidth">
              <el-select v-model="form.userRole" placeholder="请选择角色" style="width: 100%">
                <el-option label="普通用户" :value="0"></el-option>
                <el-option label="管理员" :value="1"></el-option>
              </el-select>
            </el-form-item>
            <el-form-item :label="isEdit ? '新密码' : '密码'" :label-width="formLabelWidth">
              <el-input
                v-model="form.password"
                type="password"
                :placeholder="isEdit ? '留空则不修改密码' : ''"
                autocomplete="off"
              ></el-input>
            </el-form-item>
            <el-form-item label="确认密码" :label-width="formLabelWidth">
              <el-input
                v-model="form.checkpassword"
                type="password"
                :placeholder="isEdit ? '修改密码时需再次输入' : ''"
                autocomplete="off"
              ></el-input>
            </el-form-item>
          </el-form>
          <div slot="footer" class="dialog-footer">
            <el-button @click="dialogFormVisible = false">取 消</el-button>
            <el-button type="primary" @click="onSubmitUser">确 定</el-button>
          </div>
        </el-dialog>
      </el-main>
    </el-container>
  </el-container>
</template>

<script>
import axios from "axios";
import { logoutAndRedirect } from "@/utils/auth";

const emptyUserForm = () => ({
  id: null,
  username: "",
  password: "",
  checkpassword: "",
  userRole: 0,
});

export default {
  name: "UserView",
  data() {
    return {
      dialogFormVisible: false,
      isEdit: false,
      formLabelWidth: "90px",
      currentPage: 1,
      pageSize: 5,
      total: 0,
      isSearchMode: false,
      activeKeyword: "",
      searchResults: [],

      form: emptyUserForm(),

      formInline: {
        keyword: "",
      },

      tableData: [],
    };
  },
  methods: {
    formatDate(val) {
      if (!val) return "";
      const date = new Date(val);
      if (Number.isNaN(date.getTime())) return String(val);
      const pad = (n) => String(n).padStart(2, "0");
      return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
    },
    applySearchPage(page) {
      if (!this.searchResults.length) {
        this.currentPage = 1;
        this.tableData = [];
        return;
      }
      const maxPage = Math.ceil(this.searchResults.length / this.pageSize);
      const targetPage = Math.min(Math.max(1, page), maxPage);
      this.currentPage = targetPage;
      const start = (targetPage - 1) * this.pageSize;
      this.tableData = this.searchResults.slice(start, start + this.pageSize);
    },
    fetchSearchResults(keyword, targetPage) {
      axios
        .get("/findUser", {
          params: { keyword },
        })
        .then((response) => {
          const res = response.data;
          if (res && res.code === 1) {
            this.isSearchMode = true;
            this.activeKeyword = keyword;
            this.searchResults = res.data || [];
            this.total = this.searchResults.length;
            this.applySearchPage(targetPage);
          } else {
            this.$message.error((res && res.msg) || "查询用户失败");
          }
        })
        .catch((error) => {
          console.error("Error searching users:", error);
          this.$message.error("查询用户失败");
        });
    },
    handlePageChange(page) {
      if (this.isSearchMode) {
        this.applySearchPage(page);
        return;
      }
      this.currentPage = page;
      axios
        .get("/users", {
          params: {
            page: this.currentPage,
            pageSize: this.pageSize,
          },
        })
        .then((response) => {
          const res = response.data;
          if (res && res.code === 1 && res.data) {
            const list = res.data.row || [];
            const total = res.data.total || 0;
            if (list.length === 0 && page > 1 && total > 0) {
              this.handlePageChange(page - 1);
              return;
            }
            this.tableData = list;
            this.total = total;
          } else {
            this.$message.error((res && res.msg) || "获取用户列表失败");
          }
        })
        .catch((error) => {
          console.error("Error fetching users:", error);
          this.$message.error("获取用户列表失败");
        });
    },
    refreshCurrentList() {
      if (this.isSearchMode) {
        this.fetchSearchResults(this.activeKeyword, this.currentPage);
      } else {
        this.handlePageChange(this.currentPage);
      }
    },
    onSearch() {
      const keyword = (this.formInline.keyword || "").trim();
      this.formInline.keyword = "";
      if (!keyword) {
        this.isSearchMode = false;
        this.activeKeyword = "";
        this.searchResults = [];
        this.handlePageChange(1);
        return;
      }
      this.fetchSearchResults(keyword, 1);
    },
    onAddNewUser() {
      this.isEdit = false;
      this.form = emptyUserForm();
      this.dialogFormVisible = true;
    },
    onSubmitUser() {
      const payload = {
        id: this.form.id,
        username: (this.form.username || "").trim(),
        password: this.form.password || "",
        checkpassword: this.form.checkpassword || "",
        userRole: this.form.userRole,
      };
      if (!payload.username) {
        this.$message.warning("用户名不能为空");
        return;
      }
      if (!this.isEdit && (!payload.password || !payload.checkpassword)) {
        this.$message.warning("用户名和密码不能为空");
        return;
      }
      if ((payload.password || payload.checkpassword) && payload.password !== payload.checkpassword) {
        this.$message.warning("两次输入的密码不一致");
        return;
      }
      const url = this.isEdit ? "/updateUser" : "/register";
      axios
        .post(url, payload, {
          headers: {
            "Content-Type": "application/json",
          },
        })
        .then((response) => {
          const res = response.data;
          if (res && res.code === 1) {
            this.dialogFormVisible = false;
            this.form = emptyUserForm();
            if (this.isEdit) {
              this.$message.success(res.msg || "用户信息更新成功");
            } else {
              this.$alert(res.msg || "添加新用户成功", "提示", {
                confirmButtonText: "确定",
                type: "success",
              });
            }
            this.refreshCurrentList();
          } else {
            this.$message.error((res && res.msg) || (this.isEdit ? "更新用户失败" : "添加用户失败"));
          }
        })
        .catch((error) => {
          console.error("Error submitting user:", error);
          this.$message.error(this.isEdit ? "更新用户失败，请稍后重试!" : "添加用户失败，请稍后重试!");
        });
    },
    handleEdit(index, row) {
      this.isEdit = true;
      this.form = {
        id: row.id,
        username: row.userName || "",
        password: "",
        checkpassword: "",
        userRole: row.userRole != null ? row.userRole : 0,
      };
      this.dialogFormVisible = true;
    },
    handleDelete(index, row) {
      const id = row.id;
      this.$confirm("此操作将永久删除该用户, 是否继续?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          axios
            .get(`/deleteById?id=${id}`)
            .then((response) => {
              const res = response.data;
              if (res && res.code === 1) {
                this.$message.success(res.msg || "用户已删除");
                this.refreshCurrentList();
              } else {
                this.$message.error((res && res.msg) || "删除失败");
              }
            })
            .catch((error) => {
              console.error("Error deleting user:", error);
              this.$message({
                type: "error",
                message: "删除失败，请稍后重试!",
              });
            });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消删除",
          });
        });
    },
    logout() {
      logoutAndRedirect(this);
    },
  },
  mounted() {
    this.handlePageChange(1);
  },
};
</script>

<style scoped>
.name-wrapper {
  cursor: pointer;
}

.demo-form-inline {
  padding: 16px 16px 0;
  background-color: #fff;
}

.dialog-footer {
  text-align: right;
}
</style>
