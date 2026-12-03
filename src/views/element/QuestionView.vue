<template>
  <el-container>
    <!-- <el-header>Header</el-header> -->
    <el-header style="font-size: 40px; background-color: rgb(238, 241, 246); display: flex; justify-content: space-between; align-items: center;">
      <span>Quiz后台管理</span>
      <el-button type="danger" size="mini" @click="logout">退出</el-button>
    </el-header>
    <el-container>
      <el-aside width="200px" style="background-color: rgb(238, 241, 246)">
        <!-- 注意这里加了 router 属性和 default-active -->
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
          <el-form-item label="题目">
            <el-input v-model="formInline.keyword" placeholder="请输入题目关键词"></el-input>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="onSearch">查询</el-button>
          </el-form-item>
          <el-form-item>
            <el-button type="success" @click="onAddNewQuestion">添加题目</el-button>
          </el-form-item>
        </el-form>

        <!-- 显示的table -->
        <el-table :data="tableData" style="width: 100%">
          <el-table-column label="序号" width="80">
            <template slot-scope="scope">
              <!-- <i class="el-icon-time"></i> -->
              <span>{{ scope.row.id }}</span>
            </template>
          </el-table-column>
          <el-table-column label="题目" width="250">
            <template slot-scope="scope">
              <!-- <el-popover trigger="hover" placement="top"> -->
                <!-- <p>姓名：{{ scope.row.name }}</p>
                <p>住址：{{ scope.row.address }}</p> -->
                <div slot="reference" class="name-wrapper">
                  <span>{{ scope.row.questionText }}</span>
                  <!-- <el-tag size="medium">{{ scope.row.question }}</el-tag> -->
                </div>
              <!-- </el-popover> -->
            </template>
          </el-table-column>
          <el-table-column label="选项">
            <template slot-scope="scope">
              <!-- <i class="el-icon-time"></i> -->
              <span>{{ Array.isArray(scope.row.options) ? scope.row.options.join(', ') : scope.row.options }}</span>
            </template>
          </el-table-column>
          <el-table-column label="答案" width="100">
            <template slot-scope="scope">
              <!-- <i class="el-icon-time"></i> -->
              <span>{{ scope.row.answer }}</span>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="180">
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
          style="margin-top: 20px;"
        >
        </el-pagination>

        <!-- 弹出的添加/编辑题目的会话框 -->
        <el-dialog :title="isEdit ? '编辑题目' : '添加新题目'" :visible.sync="dialogFormVisible" width="500px">
          <el-form :model="form">
            <el-form-item label="题目" :label-width="formLabelWidth">
              <el-input v-model="form.question" autocomplete="off"></el-input>
            </el-form-item>
            <el-form-item label="选项a" :label-width="formLabelWidth">
              <el-input v-model="form.optiona" autocomplete="off"></el-input>
            </el-form-item>
            <el-form-item label="选项b" :label-width="formLabelWidth">
              <el-input v-model="form.optionb" autocomplete="off"></el-input>
            </el-form-item>
            <el-form-item label="选项c" :label-width="formLabelWidth">
              <el-input v-model="form.optionc" autocomplete="off"></el-input>
            </el-form-item>
            <el-form-item label="选项d" :label-width="formLabelWidth">
              <el-input v-model="form.optiond" autocomplete="off"></el-input>
            </el-form-item>
            <el-form-item label="答案" :label-width="formLabelWidth">
              <el-input v-model="form.answer" placeholder="请输入 a、b、c 或 d" autocomplete="off"></el-input>
            </el-form-item>
          </el-form>
          <div slot="footer" class="dialog-footer">
            <el-button @click="dialogFormVisible = false">取 消</el-button>
            <el-button type="primary" @click="onSubmitQuestion">确 定</el-button>
          </div>
        </el-dialog>
      </el-main>
    </el-container>
  </el-container>
</template>

<script>
import axios from "axios";
import { logoutAndRedirect } from "@/utils/auth";

const emptyQuestionForm = () => ({
  id: null,
  question: "",
  optiona: "",
  optionb: "",
  optionc: "",
  optiond: "",
  answer: "",
});

export default {
  name: "QuestionView",
  data() {
    return {
      dialogFormVisible: false,
      isEdit: false,
      formLabelWidth: "80px",
      currentPage: 1,
      pageSize: 5,
      total: 0,
      isSearchMode: false,
      activeKeyword: "",
      searchResults: [],
      form: emptyQuestionForm(),
      formInline: { keyword: "" },
      tableData: [],
    };
  },
  methods: {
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
        .get("/findQuestion", {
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
            this.$message.error((res && res.msg) || "查询题目失败");
          }
        })
        .catch((error) => {
          console.error("Error searching questions:", error);
          this.$message.error("查询题目失败");
        });
    },
    handlePageChange(page) {
      if (this.isSearchMode) {
        this.applySearchPage(page);
        return;
      }
      this.currentPage = page;
      axios
        .get("/questions", {
          params: {
            page: this.currentPage,
            pageSize: this.pageSize,
          },
        })
        .then((response) => {
          const res = response.data;
          if (res && res.code === 1 && res.data) {
            const list = res.data.qsBeanList || [];
            const total = res.data.total || 0;
            if (list.length === 0 && page > 1 && total > 0) {
              this.handlePageChange(page - 1);
              return;
            }
            this.tableData = list;
            this.total = total;
          } else {
            this.$message.error((res && res.msg) || "获取题目列表失败");
          }
        })
        .catch((error) => {
          console.error("Error fetching questions:", error);
          this.$message.error("获取题目列表失败");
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
    onAddNewQuestion() {
      this.isEdit = false;
      this.form = emptyQuestionForm();
      this.dialogFormVisible = true;
    },
    handleEdit(index, row) {
      const options = Array.isArray(row.options) ? row.options : [];
      const ansIdx = options.indexOf(row.answer);
      const ansLetter = ansIdx >= 0 && ansIdx < 4 ? ["a", "b", "c", "d"][ansIdx] : "";
      this.isEdit = true;
      this.form = {
        id: row.id,
        question: row.questionText || "",
        optiona: options[0] || "",
        optionb: options[1] || "",
        optionc: options[2] || "",
        optiond: options[3] || "",
        answer: ansLetter,
      };
      this.dialogFormVisible = true;
    },
    onSubmitQuestion() {
      const payload = {
        id: this.form.id,
        question: (this.form.question || "").trim(),
        optiona: (this.form.optiona || "").trim(),
        optionb: (this.form.optionb || "").trim(),
        optionc: (this.form.optionc || "").trim(),
        optiond: (this.form.optiond || "").trim(),
        answer: (this.form.answer || "").trim().toLowerCase(),
      };
      if (!payload.question || !payload.optiona || !payload.optionb || !payload.optionc || !payload.optiond) {
        this.$message.warning("请填写完整的题目和四个选项");
        return;
      }
      if (!["a", "b", "c", "d"].includes(payload.answer)) {
        this.$message.warning("答案只能填写 a、b、c 或 d");
        return;
      }
      const url = this.isEdit ? "/updateQuestion" : "/addQuestion";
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
            if (this.isEdit) {
              this.$message.success(res.msg || "题目更新成功");
            } else {
              this.$alert(res.msg || "添加新问题成功", "提示", {
                confirmButtonText: "确定",
                type: "success",
              });
            }
            this.refreshCurrentList();
          } else {
            this.$message.error((res && res.msg) || (this.isEdit ? "更新失败" : "添加失败"));
          }
        })
        .catch((error) => {
          console.error("Error submitting question:", error);
          this.$message.error(this.isEdit ? "更新题目失败，请稍后重试!" : "添加题目失败，请稍后重试!");
        });
    },
    handleDelete(index, row) {
      const id = row.id;
      this.$confirm("此操作将永久删除该题目, 是否继续?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          axios
            .get(`/delQuestion?id=${id}`)
            .then((response) => {
              const res = response.data;
              if (res && res.code === 1) {
                this.$message.success(res.msg || "题目删除成功");
                this.refreshCurrentList();
              } else {
                this.$message.error((res && res.msg) || "删除失败");
              }
            })
            .catch((error) => {
              console.error("Error deleting question:", error);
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
.demo-form-inline {
  padding: 16px 16px 0;
  background-color: #fff;
  margin-bottom: 20px;
}
.name-wrapper {
  cursor: pointer;
}
.dialog-footer {
  text-align: right;
}
</style>
