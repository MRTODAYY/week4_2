<template>
  <el-container>
    <!-- <el-header>Header</el-header> -->
    <el-header style="font-size: 40px; background-color: rgb(238, 241, 246)">
      Quiz后台管理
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
        <el-form :inline="true" :model="formInline" class="demo-form-inline">
          <el-form-item label="题目">
            <el-input v-model="formInline.question" placeholder="请输入题目关键词"></el-input>
          </el-form-item>
          <!-- <el-form-item label="活动区域">
            <el-select v-model="formInline.region" placeholder="活动区域">
              <el-option label="区域一" value="shanghai"></el-option>
              <el-option label="区域二" value="beijing"></el-option>
            </el-select>
          </el-form-item> -->
          <el-form-item>
            <el-button type="primary" @click="onSubmit">查询</el-button>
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

        <!-- 弹出的添加用户的会话框 -->
        <el-dialog title="添加新题目" :visible.sync="dialogFormVisible" width="500px">
          <el-form :model="form">
            <el-form-item label="题目" :label-width="formLabelWidth">
              <el-input v-model="form.questionTitle" autocomplete="off"></el-input>
            </el-form-item>
            <el-form-item label="选项a" :label-width="formLabelWidth">
              <el-input v-model="form.optionA" autocomplete="off"></el-input>
            </el-form-item>
            <el-form-item label="选项b" :label-width="formLabelWidth">
              <el-input v-model="form.optionB" autocomplete="off"></el-input>
            </el-form-item>
            <el-form-item label="选项c" :label-width="formLabelWidth">
              <el-input v-model="form.optionC" autocomplete="off"></el-input>
            </el-form-item>
            <el-form-item label="选项d" :label-width="formLabelWidth">
              <el-input v-model="form.optionD" autocomplete="off"></el-input>
            </el-form-item>
            <el-form-item label="答案" :label-width="formLabelWidth">
              <el-input v-model="form.answer" autocomplete="off"></el-input>
            </el-form-item>
            <!-- <el-form-item label="活动区域" :label-width="formLabelWidth">
              <el-select v-model="form.region" placeholder="请选择活动区域">
                <el-option label="区域一" value="shanghai"></el-option>
                <el-option label="区域二" value="beijing"></el-option>
              </el-select>
            </el-form-item> -->
          </el-form>
          <div slot="footer" class="dialog-footer">
            <el-button @click="dialogFormVisible = false">取 消</el-button>
            <el-button type="primary" @click="dialogFormVisible = false">确 定</el-button>
          </div>
        </el-dialog>
      </el-main>
    </el-container>
  </el-container>
</template>

<script>
import axios from "axios";

export default {
  name: "QuestionView",
  data() {
    return {
      dialogFormVisible: false,
      formLabelWidth: "80px",
      currentPage: 1,
      pageSize: 5,
      total: 0,
      form: {
        questionTitle: "",
        optionA: "",
        optionB: "",
        optionC: "",
        optionD: "",
        answer: "",
      },
      formInline: { question: "" },
      tableData: [],
    };
  },
  methods: {
    handlePageChange(page) {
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
            this.tableData = res.data.qsBeanList || [];
            this.total = res.data.total || 0;
          } else {
            this.$message.error((res && res.msg) || "获取题目列表失败");
          }
        })
        .catch((error) => {
          console.error("Error fetching questions:", error);
          this.$message.error("获取题目列表失败");
        });
    },
    onAddNewQuestion() {
      this.form = { questionTitle: "", optionA: "", optionB: "", optionC: "", optionD: "", answer: "" };
      this.dialogFormVisible = true;
    },
    onSubmit() { console.log("submit!"); },
    handleEdit(index, row) { console.log(index, row); },
    handleDelete(index, row) { console.log(index, row); }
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
