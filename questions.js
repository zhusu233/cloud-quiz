// 云计算与虚拟化技术 期末刷题题库
// 题型：choice 单选 | judge 判断 | short 简答 | analysis 分析 | design 实验设计
// hot: red = xmind 红星（显示 ★★★★★）; green = xmind 绿星（显示 ★★★）
window.QUIZ_BANK = [
 {
  "id": "c01",
  "kind": "choice",
  "tag": "考点1 · 云服务模式",
  "q": "美国国家标准与技术研究院（NIST）定义的云计算 5 个关键基本特征不包括（　）。",
  "options": [
   "资源池化",
   "快速弹性",
   "广泛的网络访问",
   "完全物理隔离"
  ],
  "answer": 3,
  "explain": "NIST 的 5 个基本特征是：自助服务、广泛的网络访问、资源池化、快速弹性、计费服务。「完全物理隔离」不是它的特征。",
  "hot": "red"
 },
 {
  "id": "c02",
  "kind": "choice",
  "tag": "考点1 · 云服务模式",
  "q": "某公司只需上传应用程序代码，不必关心服务器、运行环境和扩缩容，由平台自动完成部署和运行。这种云服务模式是（　）。",
  "options": [
   "IaaS",
   "PaaS",
   "SaaS",
   "私有云"
  ],
  "answer": 1,
  "explain": "PaaS 把软件开发和运行环境（操作系统、中间件、运行时）作为服务提供，用户只管应用和数据；IaaS 提供虚拟机等基础设施；SaaS 提供现成应用。",
  "hot": "red"
 },
 {
  "id": "c03",
  "kind": "choice",
  "tag": "考点3 · 虚拟化架构",
  "q": "下列虚拟化产品中，属于裸金属架构（Bare Metal）的是（　）。",
  "options": [
   "VMware Workstation",
   "VMware ESX Server",
   "Wine",
   "JVM"
  ],
  "answer": 1,
  "explain": "裸金属架构：VMware ESX/ESXi、Citrix XenServer、Microsoft Hyper-V、华为 FusionCompute。VMware Workstation 属于寄居架构；Wine 是库虚拟化；JVM 是应用程序虚拟化。",
  "hot": "red"
 },
 {
  "id": "c04",
  "kind": "choice",
  "tag": "考点2 · 虚拟化分类",
  "q": "下列虚拟化技术中，属于用户空间虚拟化（容器虚拟化）的是（　）。",
  "options": [
   "LXC",
   "Wine",
   "JVM",
   "Xen"
  ],
  "answer": 0,
  "explain": "用户空间虚拟化（容器）：LXC、OpenVZ、Solaris Containers、FreeBSD jails、Docker。Wine 是库虚拟化；JVM 是应用程序虚拟化；Xen 是主机虚拟化。",
  "hot": "green"
 },
 {
  "id": "c05",
  "kind": "choice",
  "tag": "考点5 · Docker",
  "q": "关于 Docker 的镜像与容器，下列说法正确的是（　）。",
  "options": [
   "镜像是容器运行时的可写层",
   "容器是镜像运行时的实例，一个镜像可以创建多个容器",
   "容器是不可修改的只读模板",
   "镜像与容器一一对应，不能复用"
  ],
  "answer": 1,
  "explain": "镜像是只读模板（静态定义、分层）；容器是镜像运行时的实例，带一个可写容器层；一个镜像可以创建多个容器。",
  "hot": "red"
 },
 {
  "id": "c06",
  "kind": "choice",
  "tag": "考点5 · Namespace",
  "q": "Linux 的 6 种命名空间中，用于隔离进程 ID（PID）的是（　）。",
  "options": [
   "UTS 命名空间",
   "IPC 命名空间",
   "PID 命名空间",
   "Mount 命名空间"
  ],
  "answer": 2,
  "explain": "6 种命名空间：PID（进程号）、Mount（挂载点）、IPC（进程间通信）、User（用户）、Network（网络）、UTS（主机名/域名）。",
  "hot": "red"
 },
 {
  "id": "c07",
  "kind": "choice",
  "tag": "考点6 · 蓝皮书",
  "q": "《云计算蓝皮书（2025 年）》指出的云计算技术发展新方向不包括（　）。",
  "options": [
   "一云多算",
   "云卓越架构",
   "算力互联网",
   "区块链即服务"
  ],
  "answer": 3,
  "explain": "五个方向：一云多算、云 + 应用运行安全、云卓越架构、行业云平台与 AI 深度融合、算力互联网。"
 },
 {
  "id": "c08",
  "kind": "choice",
  "tag": "考点15 · SDN 核心思想",
  "q": "SDN 的「解耦」核心思想指的是（　）。",
  "options": [
   "用户业务系统与底层硬件分开",
   "数据平面与控制平面的分离",
   "VLAN 与 VXLAN 分开",
   "TCP 与 UDP 分开"
  ],
  "answer": 1,
  "explain": "解耦 = 数据平面（转发）与控制平面（决策）分离，通过开放的南向接口通信。",
  "hot": "red"
 },
 {
  "id": "c09",
  "kind": "choice",
  "tag": "考点11 · 流表匹配",
  "q": "OpenFlow 交换机收到一个数据包，在所有流表中都没有匹配到流表项，且没有配置 table-miss 流表项，则默认的处理是（　）。",
  "options": [
   "从入端口发回",
   "泛洪到所有端口",
   "丢弃",
   "发送给控制器"
  ],
  "answer": 2,
  "explain": "无匹配时查 table-miss（priority=0）；没有 table-miss 表项则默认丢弃。只有 table-miss 的动作为 CONTROLLER 时才会把包上送控制器。",
  "hot": "red"
 },
 {
  "id": "c10",
  "kind": "choice",
  "tag": "考点12 · 流表下发",
  "q": "通过 Floodlight 的 REST API（/wm/staticflowentrypusher/json）提前把流表下发给交换机，这种流表下发方式属于（　）。",
  "options": [
   "主动下发（Proactive）",
   "被动下发（Reactive）",
   "动态路由",
   "广播"
  ],
  "answer": 0,
  "explain": "在数据包到达之前预先下发流表 = 主动下发（Proactive）；由 Packet-in 触发、控制器临时下发 = 被动下发（Reactive）。",
  "hot": "red"
 },
 {
  "id": "c11",
  "kind": "choice",
  "tag": "考点7 · 云标准",
  "q": "我国《云计算综合标准化体系建设指南》提出的云计算综合标准化体系框架包括（　）。",
  "options": [
   "云基础、云资源、云服务、云安全 4 个部分",
   "云计算术语、参考架构、指南 3 个部分",
   "公有云、私有云、混合云、社区云 4 种部署",
   "IaaS、PaaS、SaaS、BaaS 4 种模式"
  ],
  "answer": 0,
  "explain": "《指南》的云计算综合标准化体系框架 =「云基础、云资源、云服务、云安全」4 个部分。云基础标准主要包括术语、参考架构、指南等标准。",
  "hot": "green"
 },
 {
  "id": "c12",
  "kind": "choice",
  "tag": "考点8 · 产业链",
  "q": "中国云计算产业链中，属于「运行支撑层」的一组是（　）。",
  "options": [
   "底层元器件、云基础设施",
   "云基础软件、云应用软件",
   "咨询、集成、监理、运维、培训",
   "云终端、云服务"
  ],
  "answer": 2,
  "explain": "基础设施层（底层元器件、云基础设施）→ 平台与软件层（云基础软件、云应用软件）→ 运行支撑层（咨询、集成、监理、运维、培训）→ 应用服务层（云终端、云服务）。"
 },
 {
  "id": "c13",
  "kind": "choice",
  "tag": "考点1 · 部署模式",
  "q": "按部署方式（所有权 / 开放范围），NIST 将云计算分为（　）。",
  "options": [
   "公有云、私有云、混合云、社区云",
   "IaaS、PaaS、SaaS",
   "公有云、私有云、混合云",
   "计算、存储、网络"
  ],
  "answer": 0,
  "explain": "NIST 的 4 种部署模式：公有云、私有云、混合云、社区云；3 种服务模式：IaaS、PaaS、SaaS。",
  "hot": "red"
 },
 {
  "id": "c14",
  "kind": "choice",
  "tag": "考点5 · Docker",
  "q": "Docker 的三大核心组件不包括（　）。",
  "options": [
   "Docker Client",
   "Docker Daemon",
   "Docker Registry",
   "Docker Compose"
  ],
  "answer": 3,
  "explain": "Docker 三大组件：Docker Client（客户端）、Docker Daemon（守护进程/Docker Engine）、Docker Registry（镜像仓库）。Docker Compose 是编排工具，不是组件。",
  "hot": "red"
 },
 {
  "id": "c15",
  "kind": "choice",
  "tag": "考点5 · Docker",
  "q": "Docker 中，只读的、静态定义的模板是（　）。",
  "options": [
   "镜像",
   "容器",
   "仓库",
   "数据卷"
  ],
  "answer": 0,
  "explain": "镜像是只读模板（静态定义、分层存储）；容器是镜像运行时的实例；仓库用来存放镜像。",
  "hot": "red"
 },
 {
  "id": "c16",
  "kind": "choice",
  "tag": "考点5 · Cgroups",
  "q": "Docker（Linux 容器）中，用来限制和记录进程组 CPU、内存等资源的是（　）。",
  "options": [
   "Namespace",
   "Cgroups",
   "UnionFS",
   "SELinux"
  ],
  "answer": 1,
  "explain": "Namespace 负责隔离（6 种）；Cgroups 负责资源限制（子系统、层级树、控制组）；UnionFS 负责镜像分层。",
  "hot": "red"
 },
 {
  "id": "c17",
  "kind": "choice",
  "tag": "考点14 · OpenFlow 消息",
  "q": "下列 OpenFlow 消息中，由交换机主动发起、不需要控制器应答的是（　）。",
  "options": [
   "Features",
   "Packet-in",
   "Flow-Mod",
   "Barrier"
  ],
  "answer": 1,
  "explain": "Packet-in 属于 Asynchronous（异步）消息，由交换机主动发出、单向、无需应答。Features、Flow-Mod、Barrier 都属于 Controller-to-Switch。",
  "hot": "red"
 },
 {
  "id": "c18",
  "kind": "choice",
  "tag": "考点17 · VXLAN",
  "q": "VXLAN 封装二层报文时使用的传输层协议和端口是（　）。",
  "options": [
   "TCP 4789",
   "UDP 4789",
   "UDP 8472",
   "TCP 22"
  ],
  "answer": 1,
  "explain": "VXLAN 使用 UDP 4789 端口，VNI 24 位，VTEP 是隧道端点。"
 },
 {
  "id": "c19",
  "kind": "choice",
  "tag": "考点16 · 多级流表",
  "q": "OpenFlow 1.1 相比 1.0 新增的主要特性是（　）。",
  "options": [
   "多级流表（流水线）与组表",
   "计量表",
   "多控制器与 IPv6 支持",
   "流表同步机制"
  ],
  "answer": 0,
  "explain": "版本演进：v1.0 单流表 → v1.1 流水线（多级流表）、组表 → v1.2 多控制器、IPv6 → v1.3 计量表、IPv6 扩展 → v1.4 流表同步 → v1.5 出向流表。",
  "hot": "red"
 },
 {
  "id": "c20",
  "kind": "choice",
  "tag": "考点20 · REST",
  "q": "在 RESTful 规范中，通常用于「更新资源」的 HTTP 方法是（　）。",
  "options": [
   "GET",
   "POST",
   "PUT",
   "DELETE"
  ],
  "answer": 2,
  "explain": "GET 获取、POST 创建、PUT 更新（整体）、PATCH 部分更新、DELETE 删除、HEAD 取头部信息。",
  "hot": "red"
 },
 {
  "id": "c21",
  "kind": "choice",
  "tag": "考点3 · KVM",
  "q": "下列关于 KVM 的说法正确的是（　）。",
  "options": [
   "KVM 属于寄居架构，运行在宿主操作系统之上",
   "KVM 属于混合虚拟化架构，是 Linux 内核模块，需要 CPU 支持虚拟化扩展",
   "KVM 属于库虚拟化",
   "KVM 属于应用程序虚拟化"
  ],
  "answer": 1,
  "explain": "KVM 是集成到 Linux 内核的 Hypervisor（Linux 的内核模块），需要 Intel VT / AMD-V；课件把 KVM 归为混合虚拟化架构，代表产品为 RedHat KVM。",
  "hot": "red"
 },
 {
  "id": "c22",
  "kind": "choice",
  "tag": "考点10 · SDN 控制器",
  "q": "下列关于 Floodlight 的描述，正确的是（　）。",
  "options": [
   "由 Nicira 开发的 C++ 控制器，是第一款 OpenFlow 控制器",
   "由 NTT 开发的 Python 控制器",
   "由 Big Switch Networks 开发的 Java 控制器，基于 Beacon，是本课程实验使用的控制器",
   "由 ON.LAB 推出的 Java 控制器"
  ],
  "answer": 2,
  "explain": "NOX：Nicira、C++；POX：Nicira、Python；Ryu：NTT、Python；Beacon：Stanford、Java；Floodlight：Big Switch Networks、Java、基于 Beacon；OpenDaylight：厂商主导；ONOS：ON.LAB。"
 },
 {
  "id": "c23",
  "kind": "choice",
  "tag": "考点13 · 拓扑发现",
  "q": "SDN 控制器用于发现交换机之间直连链路的协议是（　）。",
  "options": [
   "BGP",
   "LLDP",
   "SNMP",
   "OSPF"
  ],
  "answer": 1,
  "explain": "控制器周期性发带 LLDP 的 Packet-out，邻居交换机收到后 Packet-in 上报，控制器解析得到链路。LLDP = Link Layer Discovery Protocol（IEEE 802.1AB）。",
  "hot": "red"
 },
 {
  "id": "c24",
  "kind": "choice",
  "tag": "考点7 · 云基础架构",
  "q": "云基础架构是在传统 IT 部署架构的硬件层（计算、存储、网络）基础上增加了（　）。",
  "options": [
   "虚拟化层和云层",
   "应用层和传输层",
   "安全层和网络层",
   "数据层和网络层"
  ],
  "answer": 0,
  "explain": "云基础架构 = 硬件层（计算、存储、网络）+ 虚拟化层 + 云层；虚拟化层屏蔽硬件差异、提供标准化可伸缩的资源池，云层负责调配与自动化管理。",
  "hot": "red"
 },
 {
  "id": "j01",
  "kind": "judge",
  "tag": "考点1 · 部署模式",
  "q": "NIST 定义的云计算有 4 种部署模式：公有云、私有云、混合云、社区云。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "NIST 的 4 种部署模式：公有云、私有云、混合云、社区云。",
  "hot": "red"
 },
 {
  "id": "j02",
  "kind": "judge",
  "tag": "考点7 · 云标准",
  "q": "《云计算综合标准化体系建设指南》提出的标准体系包括云基础、云资源、云服务、云安全 4 个部分。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "正确，《指南》的体系框架就是这 4 部分。",
  "hot": "green"
 },
 {
  "id": "j03",
  "kind": "judge",
  "tag": "考点8 · 产业链",
  "q": "运行支撑层处于云计算产业链的中游，主要包括咨询、集成、监理、运维、培训等。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "正确。运行支撑层处于中游，是连接上下游的重要环节。"
 },
 {
  "id": "j04",
  "kind": "judge",
  "tag": "考点3 · 虚拟化架构",
  "q": "KVM 是寄居架构（Hosted Architecture）的典型代表。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 1,
  "explain": "错误。KVM 是混合虚拟化架构（Linux 内核集成）；裸金属代表是 ESX、XenServer、Hyper-V；寄居代表是 VMware Workstation。",
  "hot": "red"
 },
 {
  "id": "j05",
  "kind": "judge",
  "tag": "考点5 · Docker",
  "q": "Docker 容器共享宿主机内核、不模拟硬件，因此启动时间可达秒级。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "正确。容器共享宿主机内核，没有开机启动流程，启动秒级。",
  "hot": "red"
 },
 {
  "id": "j06",
  "kind": "judge",
  "tag": "考点5 · Docker 原理",
  "q": "在 Docker 中，Cgroups 负责命名空间隔离，Namespace 负责限制 CPU、内存等资源。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 1,
  "explain": "错误，说反了：Namespace 负责隔离（资源视图），Cgroups 负责资源限制（CPU、内存等）。",
  "hot": "red"
 },
 {
  "id": "j07",
  "kind": "judge",
  "tag": "考点14 · OpenFlow 消息",
  "q": "OpenFlow 的 Packet-in 消息属于 Asynchronous（异步）消息。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "正确。Asynchronous 消息由交换机主动发出、单向、无需应答：Packet-in、Flow-Removed、Port-Status、Error。",
  "hot": "red"
 },
 {
  "id": "j08",
  "kind": "judge",
  "tag": "考点16 · 多级流表",
  "q": "OpenFlow 1.1 起支持多级流表，数据包可按 goto-table 的顺序经过多张流表。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "正确。OpenFlow 1.1 把单流表改为多级流表（流水线）。",
  "hot": "red"
 },
 {
  "id": "j09",
  "kind": "judge",
  "tag": "考点17 · VXLAN",
  "q": "VXLAN 使用 TCP 4789 端口对二层报文进行封装。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 1,
  "explain": "错误。VXLAN 使用 UDP 4789 端口，VNI 24 位，VTEP 是隧道端点。"
 },
 {
  "id": "j10",
  "kind": "judge",
  "tag": "考点19 · 防火墙",
  "q": "Floodlight 的防火墙默认处于启用状态，并且启用后默认允许所有流量通过。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 1,
  "explain": "错误。Floodlight 防火墙默认 disabled；启用（enable）后默认拒绝所有流量，需要再 POST 规则放行。"
 },
 {
  "id": "j11",
  "kind": "judge",
  "tag": "考点9 · 云计算本质",
  "q": "云计算是分布式计算、并行计算、效用计算、网络存储、虚拟化、负载均衡、热备份冗余等技术发展融合的产物。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "正确（云第一讲原文）。"
 },
 {
  "id": "j12",
  "kind": "judge",
  "tag": "考点7 · 云基础架构",
  "q": "云基础架构是在传统 IT 的硬件层（计算、存储、网络）基础上增加了虚拟化层和云层。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "正确。",
  "hot": "red"
 },
 {
  "id": "j13",
  "kind": "judge",
  "tag": "考点3 · 虚拟化架构",
  "q": "VMware Workstation 属于裸金属架构（Bare Metal Architecture）。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 1,
  "explain": "错误。VMware Workstation 属于寄居架构（Hosted）；裸金属代表是 ESX/ESXi、XenServer、Hyper-V。",
  "hot": "red"
 },
 {
  "id": "j14",
  "kind": "judge",
  "tag": "考点2 · 全/半虚拟化",
  "q": "全虚拟化需要修改客户操作系统、加入虚拟化指令才能运行。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 1,
  "explain": "错误。需要修改客户 OS 的是半虚拟化；全虚拟化客户 OS 无需修改，由 Hypervisor 转换敏感指令。",
  "hot": "green"
 },
 {
  "id": "j15",
  "kind": "judge",
  "tag": "考点5 · Docker",
  "q": "一个 Docker 镜像可以创建多个容器，每个容器都有自己的可写层。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "正确。镜像只读、可复用；每个容器有自己的可写容器层（写时复制）。",
  "hot": "red"
 },
 {
  "id": "j16",
  "kind": "judge",
  "tag": "考点5 · Docker 组件",
  "q": "Docker Client 负责拉取镜像、创建容器和管理存储，是真正「干活」的组件。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 1,
  "explain": "错误。真正干活的是 Docker Daemon（dockerd）；Client 只把 docker 命令翻译成 REST 请求发给 Daemon。",
  "hot": "red"
 },
 {
  "id": "j17",
  "kind": "judge",
  "tag": "考点5 · Docker 仓库",
  "q": "执行 docker run -d -p 5000:5000 --name my-registry registry:2 可以自建一个监听 5000 端口的私有镜像仓库。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "正确。registry:2 就是官方的镜像仓库镜像。",
  "hot": "red"
 },
 {
  "id": "j18",
  "kind": "judge",
  "tag": "考点5 · Compose",
  "q": "docker compose down --volumes 在停止并删除容器的同时，会删除 Compose 文件中声明的命名卷。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "正确。--volumes 参数会一并删除命名卷（注意数据会丢）。",
  "hot": "red"
 },
 {
  "id": "j19",
  "kind": "judge",
  "tag": "考点14 · OpenFlow 消息",
  "q": "OpenFlow 消息头（OpenFlow Header）包含 version、type、length、xid 四个字段，xid 用于标识一次事务。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "正确：version 版本号、type 消息类型、length 长度、xid 事务 ID。",
  "hot": "red"
 },
 {
  "id": "j20",
  "kind": "judge",
  "tag": "考点15 · SDN 接口",
  "q": "SDN 控制器的南向接口用于控制器与上层应用之间的交互；北向接口用于控制器与交换机之间的通信。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 1,
  "explain": "错误，说反了：北向接口（NBI）面向应用平面；南向接口（CDPI，如 OpenFlow）面向交换机/数据平面。",
  "hot": "red"
 },
 {
  "id": "j21",
  "kind": "judge",
  "tag": "考点14 · OpenFlow 消息",
  "q": "OpenFlow 的 Packet-out（Send-Packet）消息属于 Controller-to-Switch 消息。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "正确。Send-Packet 对应 Packet-out，是控制器让交换机从指定端口发出数据包。",
  "hot": "red"
 },
 {
  "id": "j22",
  "kind": "judge",
  "tag": "考点11 · 流表匹配",
  "q": "OpenFlow 交换机收到无匹配流表项的数据包时，一定会把它发送给控制器。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 1,
  "explain": "错误。要看该表的 table-miss 表项：动作为 CONTROLLER 才送控制器；为 GOTO-TABLE 则跳到后续表；无 table-miss 或 drop 则丢弃。",
  "hot": "red"
 },
 {
  "id": "j23",
  "kind": "judge",
  "tag": "考点20 · REST",
  "q": "在 RESTful 规范中，PUT 用于更新资源，POST 用于创建资源。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "正确。GET 获取、POST 创建、PUT 更新、PATCH 部分更新、DELETE 删除。",
  "hot": "red"
 },
 {
  "id": "j24",
  "kind": "judge",
  "tag": "考点5 · 多租户",
  "q": "多租户技术能让一个单独的应用实例为多个组织服务，同时保持隔离性和安全性。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "正确（PaaS 层主要技术之一，另一个是 REST、并行处理、应用服务器、分布式缓存等）。"
 },
 {
  "id": "s01",
  "kind": "short",
  "tag": "考点1 · 云服务模式",
  "q": "简述 IaaS、PaaS、SaaS 三种云服务模式的含义，各举一个实例，并说明三种模式下服务商与用户的责任边界。",
  "answer": "**IaaS（基础设施即服务）**：把服务器、存储、网络等基础设施资源（经虚拟化）作为服务提供；用户可部署任意软件（含操作系统和应用），不管理底层基础设施，但能控制操作系统的选择、存储空间、部署的应用和少量网络组件。例：阿里云 ECS、AWS EC2、OpenStack。\n**PaaS（平台即服务）**：把软件开发和运行的环境（操作系统、中间件、数据库、运行时）作为服务提供；用户只管应用和数据。例：Google App Engine、阿里云 SAE、Heroku。\n**SaaS（软件即服务）**：把应用软件作为服务提供，用户通过浏览器/客户端直接使用，无需安装维护。例：Gmail、Office 365、钉钉、Salesforce。\n**责任边界**：IaaS 服务商负责到虚拟化层（硬件 + 虚拟化），用户负责 OS、中间件、运行时、应用、数据；PaaS 服务商负责 OS、运行时、中间件，用户只管应用和数据；SaaS 服务商负责整个应用，用户只管使用。\n**层次关系**：IaaS 在最底层，PaaS 在中间，SaaS 在顶层；SaaS 可基于 PaaS 开发、部署在 IaaS 上。",
  "explain": "",
  "hot": "red"
 },
 {
  "id": "s02",
  "kind": "short",
  "tag": "考点3 · 虚拟化架构",
  "q": "虚拟化架构分为寄居架构、裸金属架构和混合虚拟化架构。请分别说明三者的含义、优缺点，并各举一个典型产品；另外简述全虚拟化与半虚拟化的区别。",
  "answer": "**寄居架构（Hosted）**：在操作系统之上安装、运行虚拟化程序，依赖主机操作系统管理硬件。优点：硬件兼容性好、对物理硬件要求低；缺点：虚拟化层不能直接操作硬件、性能损耗大。例：VMware Workstation、Virtual PC。\n**裸金属架构（Bare Metal）**：直接在硬件上安装虚拟化软件，再在其上装操作系统和应用。优点：不依赖特定 OS、性能好、可靠性高；缺点：硬件兼容性差、对物理硬件要求高。例：VMware ESX Server、Citrix XenServer、Microsoft Hyper-V、华为 FusionCompute。\n**混合虚拟化架构**：操作系统内核与虚拟化层整合、共同作用于硬件。优点：兼容 Linux 特性、可同步 Linux 补丁、虚拟机性能好；缺点：需要 CPU 支持虚拟化扩展。例：RedHat KVM。\n**全虚拟化**：客户操作系统无需修改，由 Hypervisor 转换敏感指令（例 VMware Workstation、ESX 早期版本）。\n**半虚拟化**：修改客户操作系统、加入虚拟化指令，直接通过 Hypervisor 调用硬件，减少转换开销（例 Xen PV、Hyper-V）。\n（另：硬件辅助虚拟化 = CPU 新增指令集和运行模式，如 Intel VT、AMD-V。）",
  "explain": "",
  "hot": "red"
 },
 {
  "id": "s03",
  "kind": "short",
  "tag": "考点5 · Docker",
  "q": "简述 Docker 三大组件（Docker Client、Docker Daemon、Docker Registry）的作用；说明镜像、容器、仓库的关系；并说明 Docker 利用 Namespace、Cgroups、UnionFS 实现容器虚拟化的原理。",
  "answer": "**Docker Client（客户端）**：接收用户 docker 命令，把命令翻译成 REST 请求发给守护进程，本身不「干活」；可与 Daemon 不在同一台机器（-H tcp://…）。\n**Docker Daemon（dockerd，守护进程 / Docker Engine）**：真正干活——拉取镜像、创建容器、管理网络与存储，常驻后台。\n**Docker Registry（镜像仓库）**：集中存放和分发镜像；默认 Docker Hub，可自建（registry:2，端口 5000）。\n**关系**：镜像是只读模板（静态定义、由多层叠加）；容器是镜像运行时的实例（在镜像上加一个可写容器层，写时复制）；一个镜像可创建多个容器；仓库用来存放镜像（仓库名:标签）。\n**Namespace**：6 种（PID、Mount、IPC、User、Network、UTS），为进程提供独立的资源视图，实现隔离。\n**Cgroups**：子系统、层级树、控制组三要素，限制和记账进程组的 CPU、内存等资源。\n**UnionFS**：联合文件系统，镜像分层叠加（只读层），容器层可写，写时复制（COW）。\n三者结合 → 轻量级、启动秒级、共享宿主机内核的容器虚拟化。",
  "explain": "",
  "hot": "red"
 },
 {
  "id": "s04",
  "kind": "short",
  "tag": "考点15 · SDN 核心思想",
  "q": "简述 SDN 的三个核心思想（解耦、抽象、可编程）及其含义。",
  "answer": "**解耦（Decoupling）**：数据平面与控制平面分离。控制平面负责上层的控制决策，数据平面负责数据交换转发，双方遵循开放的南向接口（如 OpenFlow）通信。好处：实现网络逻辑集中控制、体系结构与技术独立演进。挑战：单一控制器瓶颈、多控制器状态一致性、响应延迟。\n**抽象（Abstraction）**：网络功能的抽象。转发抽象——数据平面抽象成通用转发模型（如 OpenFlow Switch），转发行为与硬件无关；分布状态抽象——控制层把设备的分布状态抽象成全局网络视图；配置抽象——用网络编程语言描述网络行为，再映射为物理配置；Overlay 架构实现了对基础网络设施的抽象。\n**可编程（Programmable）**：基于整个网络（而不是单个设备）的可编程。通过北向接口（REST API）和南向接口（OpenFlow），用软件定义网络行为、灵活控制转发策略。",
  "explain": "",
  "hot": "red"
 },
 {
  "id": "s05",
  "kind": "short",
  "tag": "考点14 · OpenFlow 消息",
  "q": "OpenFlow 消息分为哪三大类？每类各写出 3 个主要消息，并简要说明其作用。",
  "answer": "**Controller-to-Switch（控制器发起）**：Features（获取交换机特性：dpid、n_tables 等）；Configuration（查询/设置配置）；Modify-State（修改流表/组表/端口状态，如 Flow-Mod）；Read-State（读统计信息）；Send-Packet（Packet-out，让交换机从指定端口发包）；Barrier（确认前面的消息已处理）。\n**Asynchronous（异步，交换机主动、单向、无需应答）**：Packet-in（交换机收到无匹配的包或 table-miss 为 CONTROLLER 时把包/包头上报控制器）；Flow-Removed（流表项被删除时通知）；Port-Status（端口状态变化）；Error（错误通知）。\n**Symmetric（对称，双方均可主动发起）**：Hello（建立连接、协商版本）；Echo（回显，测延迟/保持连接）；Vendor（厂商自定义）。\n（加分）消息格式：OpenFlow Header（version、type、length、xid）＋ 消息体；版本演进：v1.0 单流表 → v1.1 多级流表、组表 → v1.3 计量表 → v1.4 流表同步 → v1.5 出向流表。",
  "explain": "",
  "hot": "red"
 },
 {
  "id": "s06",
  "kind": "short",
  "tag": "考点12 · 流表下发",
  "q": "简述 SDN 控制器「主动下发」与「被动下发」流表的区别，并各举一个实验中的例子。",
  "answer": "**主动（Proactive）**：在数据包到达 OpenFlow 交换机之前预先下发流表（静态配置）。优点：没有首包延迟、控制器压力小；缺点：需要预先知道流量策略，难以应对未知流。\n实验例：Floodlight 用 staticflowentrypusher REST 接口提前下发 in_port=100 actions=output=flood 的流表（ovs-ofctl dump-flows 可以看到）。\n**被动（Reactive）**：交换机收到数据包、没有匹配的流表项时，通过 Packet-in 把包上送控制器；控制器计算决策后下发 Flow-Mod（流表）或 Packet-out，随后数据包被转发，后续同流直接命中。\n实验例：OVS 接到 Floodlight 后默认 table-miss 是 priority=0 actions=CONTROLLER:65535，第一个 ping 包被上送控制器。\n（特点：被动按需、灵活，但有首包延迟、控制器压力大。）",
  "explain": "",
  "hot": "red"
 },
 {
  "id": "s07",
  "kind": "short",
  "tag": "考点13 · LLDP 拓扑发现",
  "q": "简述 SDN 控制器如何利用 LLDP 完成拓扑发现（直连链路发现）的过程。",
  "answer": "SDN 中链路发现由控制器统一完成（传统网络由各网元自己做）。直连链路用 LLDP，非直连链路用广播。\n1. 控制器周期性地向每台交换机的每个端口发送「带有 LLDP 数据包的 Packet-out 消息」；\n2. 交换机把 LLDP 报文从指定端口转发出去，传到邻居交换机；\n3. 邻居交换机收到 LLDP（匹配到 LLDP 规则），通过 Packet-in 消息上报控制器（带 dpid、入端口）；\n4. 控制器解析 LLDP 载荷里的源交换机/源端口信息，与收到该包的交换机/端口配对，得到一条链路（link）；\n5. 控制器周期性重复，维护全局拓扑视图。网络规模较大时收敛较慢。\nLLDP = Link Layer Discovery Protocol（链路层发现协议，IEEE 802.1AB）；Floodlight 的 Link Discovery Manager 使用 LLDP；Mininet 中 --observe-links 会自动下发 LLDP。",
  "explain": "",
  "hot": "red"
 },
 {
  "id": "s08",
  "kind": "short",
  "tag": "考点11 · 流表匹配",
  "q": "简述 OpenFlow 交换机收到数据包后的流表匹配过程（单流表 / 无匹配时的处理）。",
  "answer": "OpenFlow 把转发抽象成「匹配（Match）—动作（Action）」：收到数据包后，从 table 0 开始按优先级从高到低逐条匹配流表项。\n**匹配成功**：更新该流表项的计数器，执行它对应的动作/指令集（output、drop、修改包头、送控制器 CONTROLLER、goto-table 等）。\n**匹配失败**：查该表的 table-miss 表项（priority=0、匹配所有）：常见动作是 CONTROLLER（上送控制器，Packet-in）、NORMAL、GOTO-TABLE、DROP；若没有 table-miss 表项，默认丢弃。\n**上送控制器后**：控制器发 Flow-Mod 修改流表，或用 Packet-out 把包发回，后续同流直接命中。\nOpenFlow 1.0 流表项三部分：包头域（12 元组：入端口、源/目的 MAC、以太类型、VLAN、源/目的 IP、IP 协议、ToS、TCP/UDP 源/目的端口）、计数器、动作表。\n实验现象：priority=1,in_port=100 actions=mod_nw_src:9.181.137.1,normal → ns1 的 tcpdump 抓到源 IP 变成 9.181.137.1 的 ICMP。",
  "explain": "",
  "hot": "red"
 },
 {
  "id": "s09",
  "kind": "short",
  "tag": "考点16 · 多级流表",
  "q": "简述 OpenFlow 多级流表的匹配过程（流水线）及流表项的组成。",
  "answer": "OpenFlow 1.1 起由单流表改为多级流表（流水线 pipeline）：数据包从 table 0 开始，可依次经过多张表。\n**流表项组成**：匹配域 + 优先级 + 计数器 + 指令集 + 计时器 + Cookie（1.3 起还有 Flags）。\n**匹配**：每张表按优先级从高到低匹配；命中后执行该表项的指令集：Apply-Actions（立即执行动作）、Write-Actions（写入动作集）、Write-Metadata、Goto-Table（跳到指定表继续匹配）、Clear-Actions、Meter 等。\n**未命中**：查该表的 table-miss 表项（priority=0，匹配所有）：可以 Goto-Table、送控制器（CONTROLLER）或丢弃。\n**典型分工**：table 0 按入端口/MAC 匹配 → table 1 处理 VLAN → 后续表处理 IP、端口等。\n配套还有组表（Group Table：组播、负载均衡、容灾）和计量表（Meter Table：QoS 限速）。",
  "explain": "",
  "hot": "red"
 },
 {
  "id": "s10",
  "kind": "short",
  "tag": "考点17 · VXLAN+OVS",
  "q": "简述如何用 Open vSwitch + VXLAN 实现跨数据中心的大二层网络（思路 + 关键配置命令 + 验证）。",
  "answer": "**思路**：两地各一台 Linux 主机，用 netns 模拟虚拟机、veth pair 连到 OVS 网桥；在两台主机的 OVS 上各加一个 type=vxlan 的端口（VTEP），用 UDP 4789 把二层帧封装起来，形成 Overlay 大二层网络。\n**A 地关键命令**：\n```\nip netns add vm1\nip link add veth-vm type veth peer name veth-ovs\nip link set veth-vm netns vm1\nip netns exec vm1 ip addr add 10.0.0.1/24 dev veth-vm\nip netns exec vm1 ip link set veth-vm up\novs-vsctl add-br br0\nip link set veth-ovs up\novs-vsctl add-port br0 veth-ovs\novs-vsctl add-port br0 vxlan0 -- set interface vxlan0 type=vxlan options:remote_ip=<B地IP> options:key=100\n```\nB 地对称配置（remote_ip 改为 A 地 IP，key 相同），VM 的 IP 设为 10.0.0.2/24。\n**验证**：ip netns exec vm1 ping 10.0.0.2；ovs-vsctl show；ovs-ofctl dump-flows br0；tcpdump -i vxlan0 -n。\n**易错点**：veth 两端及 OVS 端口要 up；两端 VNI（options:key）一致、remote_ip 填对方 VTEP 的 IP；underlay IP 先通；防火墙放行 UDP 4789；注意 MTU。",
  "explain": ""
 },
 {
  "id": "s11",
  "kind": "short",
  "tag": "考点19 · Floodlight 防火墙",
  "q": "简述 Floodlight 防火墙（实验三）的配置步骤与观察到的现象。",
  "answer": "1. 启动 Floodlight（java -jar target/floodlight.jar，端口 8080/6653），Mininet 用 mn --controller=remote,ip=…,port=6653 连上控制器；\n2. 查看状态：curl http://localhost:8080/wm/firewall/module/status/json → 默认 firewall disabled；关闭：/wm/firewall/module/disable/json；\n3. 开启防火墙：curl http://localhost:8080/wm/firewall/module/enable/json -X PUT -d '' → firewall running；\n4. 防火墙关闭时 pingall 能通；开启后 pingall 全部丢包（默认拒绝 all）；\n5. 添加允许规则（POST /wm/firewall/rules/json）：例如 ARP 双向规则 {\"src-ip\":\"10.0.0.1/32\",\"dst-ip\":\"10.0.0.2/32\",\"dl-type\":\"ARP\"} 和 ICMP 规则 {\"src-ip\":\"10.0.0.1/32\",\"dst-ip\":\"10.0.0.2/32\",\"nw-proto\":\"ICMP\"}（双向各一条，共 4 条），再 pingall → 又通了；\n6. 规则可在 http://localhost:8080/ui/pages/firewall.html 查看；这些规则存在控制器里（反应式），不是直接下发到交换机。\n现象链：关闭 → pingall 通；开启 → pingall 100% 丢包；加规则 → pingall 恢复 0% 丢包。",
  "explain": ""
 },
 {
  "id": "s12",
  "kind": "short",
  "tag": "考点20 · REST",
  "q": "说明 RESTful 规范中 HTTP 方法的作用，并写出 REST 的约束条件。",
  "answer": "**HTTP 方法**：GET 获取资源；POST 创建资源；PUT 更新资源（整体）；PATCH 更新资源的部分属性；DELETE 删除资源；HEAD 获取资源的头部信息。\n**REST** = Representational State Transfer（表述性状态转移），Roy Thomas Fielding 2000 年博士论文提出；RESTful 是满足 REST 约束的架构风格；REST API 是遵循 RESTful 设计的 API。\n**约束条件**：客户-服务器（Client-Server）、无状态（Stateless）、缓存（Cache）、统一接口（Uniform Interface，核心）、分层系统（Layered System）、按需代码（Code-On-Demand，可选）。\n**设计要点**：用「HTTP 动词 + URI」表示对资源的操作，如 DELETE /students/10（而不是 /student/delete?id=10）。\n**Floodlight 实例**：GET /wm/core/controller/switches/json 查交换机；POST /wm/staticflowentrypusher/json 下发流表；POST /wm/firewall/rules/json 添加防火墙规则。",
  "explain": "",
  "hot": "red"
 },
 {
  "id": "s13",
  "kind": "short",
  "tag": "考点1 · 云计算定义",
  "q": "写出 NIST 对云计算的定义，并列出其 5 个基本特征、3 种服务模式和 4 种部署模式。",
  "answer": "**NIST 定义**：云计算是一种能够通过网络以便利的、按需付费的方式获取计算资源（包括网络、服务器、存储、应用和服务等）并提高其可用性的模式。这些资源来自一个共享的、可配置的资源池，并能够以最省力和无人干预的方式获取和释放。\n**5 个基本特征**：自助服务、广泛的网络访问、资源池化、快速弹性、计费服务。\n**3 种服务模式**：IaaS、PaaS、SaaS。\n**4 种部署模式**：公有云、私有云、混合云、社区云。\n（补充：云计算是继 20 世纪 80 年代大型机到客户端-服务器之后的又一次巨变，是分布式计算、并行计算、效用计算、网络存储、虚拟化、负载均衡、热备份冗余等技术发展融合的产物。）",
  "explain": "",
  "hot": "red"
 },
 {
  "id": "s14",
  "kind": "short",
  "tag": "考点9 · 云计算与分布式计算",
  "q": "简述云计算与分布式计算的区别和联系。",
  "answer": "**联系**：分布式计算是云计算涉及的一项重要技术；云计算是分布式计算、并行计算、效用计算、网络存储、虚拟化、负载均衡、热备份冗余等技术发展融合的产物。\n**区别**：\n① 分布式计算更多解决多个计算节点共同提供更强计算能力的问题；云计算的核心是终端计算和存储能力向云端迁移、集中，并能弹性扩展。\n② 分布式计算往往更强调单个 Request 请求的拆分（通过应用设计把任务分解）；云计算 PaaS 层往往不拆分单个 Request，而是把用户访问的多个 Request 并发，通过调度规则分发。\n③ 从用户角度：分布式计算由多个用户合作完成；云计算没有用户参与，是交给网络另一端的服务器完成。\n④ 商业模式：云计算按使用时间（硬件）或流量（带宽）计费，商业模式明确；分布式计算没有这种直接的商业模式。",
  "explain": ""
 },
 {
  "id": "s15",
  "kind": "short",
  "tag": "考点2 · 虚拟化分类",
  "q": "汇总虚拟化的技术分类（主机虚拟化、容器虚拟化、库虚拟化、应用虚拟化）并各举一例。",
  "answer": "**主机虚拟化**：完全虚拟化（VMware Workstation、KVM、Xen HVM）、半虚拟化（Xen PV、UML）、模拟（QEMU）。\n**用户空间虚拟化（容器虚拟化）**：不需要硬件支持、不模拟硬件、共用宿主机内核、启动时间秒级。LXC（namespace + cgroups）、OpenVZ、Solaris Containers、FreeBSD jails、Docker。\n**库虚拟化**：Wine、Cygwin。\n**应用程序虚拟化**：JVM（Java 虚拟机）、PVM（Python 虚拟机）。\n**其他分类**：按硬件资源调用方式——全虚拟化、半虚拟化、硬件辅助虚拟化（Intel VT、AMD-V）；按实现层次——硬件虚拟化、操作系统虚拟化、应用程序虚拟化；按应用领域——服务器、存储、应用、平台、桌面、网络虚拟化。",
  "explain": "",
  "hot": "green"
 },
 {
  "id": "s16",
  "kind": "short",
  "tag": "考点7 · 云标准与云基础架构",
  "q": "写出我国云计算综合标准化体系框架的四个组成部分及各自主要内容，并说明「云基础架构」的层次。",
  "answer": "**《云计算综合标准化体系建设指南》**（工信部 2015）体系框架 = 云基础、云资源、云服务、云安全 4 个部分：\n① 云基础标准：统一云计算及相关概念，为其他标准提供支撑。主要包括云计算术语、参考架构、指南等标准。\n② 云资源标准：规范和引导关键软硬件产品研发以及计算、存储等资源的管理和使用。主要包括关键技术、资源管理、资源运维等标准。\n③ 云服务标准：规范云服务设计、部署、交付、运营和采购及云平台间数据迁移。主要包括服务采购、服务质量、服务计量和计费、服务能力评价等。\n④ 云安全标准：指导云计算环境下的网络安全、系统安全、服务安全和信息安全。主要包括安全管理、服务安全、安全技术和产品、安全基础等。\n**云基础架构**：在传统 IT 部署架构的硬件层（计算、存储、网络）基础上增加虚拟化层和云层。虚拟化层屏蔽硬件差异，提供标准化、可伸缩的虚拟化资源池；云层做资源调配和自动化管理。",
  "explain": "",
  "hot": "red"
 },
 {
  "id": "s17",
  "kind": "short",
  "tag": "考点8 · 云计算产业链",
  "q": "写出中国云计算产业链全景的四个层面及各自内容，并详细说明运行支撑层。",
  "answer": "**四个层面**：基础设施层（底层元器件、云基础设施）→ 平台与软件层（云基础软件、云应用软件）→ 运行支撑层 → 应用服务层（云终端、云服务）。\n**运行支撑层**：为云计算服务体系建设提供规划、咨询及整合相关基础设施资源进行云计算服务体系建设以及相关运维和培训服务的产业集合，处于中游，是连接上下游产业的重要环节；是目前发展最活跃、发展速度最快的环节之一。\n**细分环节**：咨询、集成、监理、运维、培训。\n代表企业：咨询（赛迪顾问、赛迪信息）；集成（软通动力、奇虎360、中国软件评测中心）；监理（北京长城电子、中信国安、中华通信）；运维（中国电信/联通/移动、世纪互联、Cisco）；培训（华三通信、腾讯云）。",
  "explain": ""
 },
 {
  "id": "s18",
  "kind": "short",
  "tag": "考点6 · 蓝皮书五方向",
  "q": "写出《云计算蓝皮书（2025 年）》指出的 5 个技术发展新方向（按层面）。",
  "answer": "（1）基础设施层面：**一云多算**——聚焦「云 + 人工智能」协同发展，实现一个云平台对多种算力资源高效协同调度、管理和数据打通。\n（2）运行安全层面：**云 + 应用运行安全**——面向业务构建监管控一体化的运行安全保障能力。\n（3）优化治理层面：**云卓越架构**——围绕上云应用场景搭建适配的云上架构，释放云计算业务价值。\n（4）行业应用层面：**行业云平台与 AI 深度融合**——行业云平台成为行业智能应用孵化器，加速向 AI 行业云进阶。\n（5）互联互通层面：**算力互联网**——成为企业「上云用算」的核心要素，支撑灵活、可扩展的算力服务生态。\n口诀：一云多算、云+安全、云卓越架构、行业云+AI、算力互联网。",
  "explain": ""
 },
 {
  "id": "s19",
  "kind": "short",
  "tag": "考点2 · OVS",
  "q": "简述 Open vSwitch 的组成、数据包处理流程与常用命令。",
  "answer": "**三个重要组件**：ovsdb-server（数据库服务，存储网桥、端口等配置）；ovs-vswitchd（核心，管理流表、提供 OpenFlow 接口）；Forwarding Path（内核 datapath，缓存流表并负责转发）。\n**数据包处理流程**：datapath 内核模块收到包 → 送用户空间 → 第一条流的数据包发往控制器 → ovs-vswitchd 在 OpenFlow 流表中匹配 → 设置 datapath flow → 把 actions 返回 datapath → 转发。\n**常用命令**：ovs-vsctl（网桥、端口配置）、ovs-ofctl（流表）、ovs-appctl（管理 ovs-vswitchd/日志、fdb/show、ofproto/trace、dpctl/show）、ovs-dpctl（内核 datapath，旧命令）、ovsdb-tool、ovs-pki。\n**特性**：支持 OpenFlow 与 OVSDB 集中控制、VLAN 802.1Q、隧道 vxlan/gre、Port bonding/LACP、NetFlow/IPFIX/sFlow 等。",
  "explain": "",
  "hot": "green"
 },
 {
  "id": "s20",
  "kind": "short",
  "tag": "考点16 · OpenFlow 端口/组表/计量表",
  "q": "简述 OpenFlow 交换机的端口类型、组表和计量表。",
  "answer": "**端口类型**：物理端口；逻辑端口（对物理端口的虚拟化，数据包需要 tunnel_id）；保留端口（ALL、CONTROLLER、TABLE、IN_PORT、ANY、LOCAL、NORMAL、FLOOD）。\n保留端口含义：ALL 转发给所有出端口（除入端口）；CONTROLLER 送控制器；TABLE 对 packet-out 执行流表操作；LOCAL 送本地网络栈；IN_PORT 从入端口发出；NORMAL 用交换机传统转发机制；FLOOD 按最小生成树洪泛。\n**组表（Group Table）**：组表号、组表类型、计数器、动作桶；类型 all / indirect（必须支持）、select / fast failover（可选）；用于组播、负载均衡、容灾备份、聚合。\n**计量表（Meter Table）**：计量表号、计量带（Meter Bands）、计数器；实现 QoS（限速、DiffServ 等）。",
  "explain": "",
  "hot": "red"
 },
 {
  "id": "a01",
  "kind": "analysis",
  "tag": "考点11、12、16 · 综合",
  "q": "某 SDN 实验拓扑中，OpenFlow 交换机 ovs-switch 连接到 Floodlight 控制器（192.168.17.41:6653），并设置 fail-mode=secure，交换机启动后初始只有一条流表：\n\n```\npriority=0 actions=CONTROLLER:65535\n```\n\n主机 ns0 接在 ofport 100，ns1 接在 ofport 101。请回答：\n（1）主机 ns0 第一次 ping ns1 时，交换机收到首包后如何处理？控制器接着做什么？请按顺序写出流程。\n（2）若事先用 Floodlight REST API（staticflowentrypusher）提前下发了「priority=32768, in_port=100, actions=output=flood」的流表，首包的处理有何不同？这种方式叫什么？\n（3）写出用 ovs-ofctl 查看交换机流表、用 ofproto/trace 追踪一个「从 ofport 100 进入、目的 MAC 为 p1」的报文的关键命令；并说明 trace 输出中的「Datapath actions」表示什么。",
  "answer": "**（1）首包处理流程（4 分）**\n① ns0 发出的 ICMP 帧从 ovs-switch 的 ofport 100 进入交换机；\n② 交换机从 table 0 开始按优先级从高到低匹配流表，没有匹配项，命中唯一的 table-miss 流表项（priority=0，actions=CONTROLLER:65535）；\n③ 交换机通过 Packet-in 消息把该数据包（或包头 + 缓冲号）上送 Floodlight 控制器；\n④ 控制器根据拓扑/转发策略计算，下发 Flow-Mod（流表），必要时再用 Packet-out 把包发回；\n⑤ 交换机安装流表后转发该数据包；后续属于同一条流的数据包直接命中流表转发，不再上送控制器。\n\n**（2）有预先下发的流表时（3 分）**\n首包进入后，直接命中优先级更高的 priority=32768、in_port=100 的流表项（不必匹配 priority=0 的 table-miss），按 actions=output=flood 泛洪到其他端口，不会产生 Packet-in，也不需控制器介入。\n这种方式叫**主动下发（Proactive）**。优点：没有首包延迟、控制器压力小；缺点：必须预先知道流量策略。\n\n**（3）命令与含义（3 分）**\n```\novs-ofctl -O OpenFlow13 dump-flows ovs-switch\novs-appctl ofproto/trace ovs-switch \"in_port=100,dl_src=<p0的MAC>,dl_dst=<p1的MAC>\" -generate\n```\n「Datapath actions」表示数据平面最终对该报文执行的动作（输出到哪些端口、push_vlan/pop_vlan、drop 等），即这个报文最终被如何处理。",
  "explain": "",
  "hot": "red"
 },
 {
  "id": "a02",
  "kind": "analysis",
  "tag": "考点11 · 流表动作分析",
  "q": "在实验四中，ovs-switch 上执行：\n\n```\novs-ofctl add-flow ovs-switch \"priority=1,idle_timeout=0,in_port=100,actions=mod_nw_src:9.181.137.1,normal\"\n```\n\nns0（p0，192.168.2.100）执行 ping 192.168.2.101，同时在 ns1 上 tcpdump。\n（1）tcpdump 抓到的 ICMP 源地址是什么？为什么 ping 显示 100% 丢包？\n（2）如果删掉上面这条、改为 priority=2,idle_timeout=0,dl_type=0x0800,nw_proto=1,actions=output:102，ns2 上 tcpdump 会看到什么？ping 能通吗？\n（3）这两条流表分别体现了 SDN 数据平面的什么能力？",
  "answer": "**（1）** ns1 的 tcpdump 抓到 `9.181.137.1 > 192.168.2.101: ICMP echo request`（源 IP 被 OVS 改写）。回包要发给 9.181.137.1，这不是 ns0 的地址，ns0 收不到，所以 ping 显示 100% 丢包。\n**（2）** 删掉原规则后，所有 IPv4 的 ICMP 报文被从 ofport 102（p2）输出。ns2 的 tcpdump 会抓到 `192.168.2.100 > 192.168.2.101` 的 ICMP echo request（源地址没有改写）；ping 仍然 100% 丢包（包被转到 p2，.101 收不到）。\n**（3）** 第一条体现 SDN 数据平面可以**修改包头字段**（mod_nw_src 改写源 IP）；第二条体现可以**重新指定转发端口**（output:102 重定向）。说明转发行为是由流表定义的，是可编程的。",
  "explain": "",
  "hot": "red"
 },
 {
  "id": "a03",
  "kind": "analysis",
  "tag": "考点12 · 排错分析",
  "q": "把 OVS 3.3.9 的网桥接到 Floodlight 1.2 后，`ovs-vsctl get Controller ovs-switch is_connected` 反复 true→false；用 REST 下发流表返回 `Entry pushed`，但 `ovs-ofctl dump-flows` 里看不到；Floodlight 日志出现 `Error while processing message from switch` 和 `Switch ... was not connected to the controller`。\n（1）最可能的原因是什么？\n（2）怎么解决？\n（3）若 staticflowentrypusher 用 \"ingress-port\":\"100\" 做匹配键，日志报 unknown token，应改成什么？",
  "answer": "**（1）原因**：OVS 3.3.9 默认与控制器协商到 OpenFlow 1.4/1.5，而 Floodlight 1.2 只支持到 OpenFlow 1.3，收到高版本消息无法处理 → 连接被断开；连接不在（not connected），流表就无法下发。\n**（2）解决**：把网桥的 OpenFlow 版本限制为 1.3，再重新设置控制器：\n```\novs-vsctl set Bridge ovs-switch protocols=OpenFlow13\novs-vsctl set-controller ovs-switch tcp:192.168.17.41:6653\novs-vsctl set Bridge ovs-switch fail-mode=secure\n```\n之后 `ovs-vsctl show` 里应看到 `is_connected: true`，再下发流表即可在 `ovs-ofctl -O OpenFlow13 dump-flows ovs-switch` 看到。\n**（3）** 当前依赖版本的 StaticEntryPusher 不识别 `ingress-port`，应改为 `in_port`（例如 {\"switch\":\"<dpid>\",\"name\":\"my-flow1\",\"priority\":\"32768\",\"in_port\":\"100\",\"active\":\"true\",\"actions\":\"output=flood\"}）。",
  "explain": ""
 },
 {
  "id": "e01",
  "kind": "design",
  "tag": "考点17 · VXLAN+OVS",
  "q": "某企业在 A、B 两地各有一台 Linux 服务器（各有一个物理网卡连到 IP 骨干网，彼此 IP 可互通），希望两地数据中心的「虚拟机」处在同一个二层网络（大二层）。现用 Open vSwitch ＋ VXLAN 进行实验：\n（1）画出（或文字描述）实验拓扑，说明 VTEP 和 VXLAN 隧道的作用。\n（2）以 A 地为例，写出创建 netns 模拟 VM、创建 veth pair、配置 IP、创建 OVS 网桥、把 veth 加入网桥、创建 VXLAN 端口的关键命令。\n（3）写出验证 A 地与 B 地 VM 互通的命令。\n（4）列出 3 个该实验的易错点。",
  "answer": "**（1）拓扑与概念（3 分）**\n拓扑：A 地 Linux 主机的 netns（模拟 VM，10.0.0.1/24）──veth pair── A 地 OVS 网桥 br0 ── vxlan0（VTEP A）══VXLAN 隧道（UDP 4789）══ vxlan0（VTEP B）── B 地 OVS 网桥 br0 ── veth pair ── B 地 netns（10.0.0.2/24）。\nVTEP（VXLAN Tunnel End Point）：VXLAN 隧道的端点，负责把二层帧封装进 VXLAN/UDP/IP 报文（以及解封装）。\nVXLAN 隧道：在 IP（三层）的 underlay 网络上构建二层 overlay 网络，VNI 标识二层网段（24 位），UDP 端口 4789；两地 VTEP 互通后，两边的 VM 就像接在同一台交换机上（大二层）。\n\n**（2）A 地关键命令（7 分）**\n```\n# 1) netns + veth：模拟 VM 和网卡\nip netns add vm1\nip link add veth-vm type veth peer name veth-ovs\nip link set veth-vm netns vm1\nip netns exec vm1 ip addr add 10.0.0.1/24 dev veth-vm\nip netns exec vm1 ip link set veth-vm up\nip netns exec vm1 ip link set lo up\n\n# 2) OVS 网桥 + 端口\novs-vsctl add-br br0\nip link set veth-ovs up\novs-vsctl add-port br0 veth-ovs\nifconfig br0 10.0.0.254 netmask 255.255.255.0 up   # 可选：br0 作网关\n\n# 3) VXLAN 端口（隧道）：remote_ip = B 地 VTEP 的 IP，两端 key（VNI）要一致\novs-vsctl add-port br0 vxlan0 -- set interface vxlan0 type=vxlan \\\n    options:remote_ip=<B 地的 IP> options:key=100\n\n# 4) 查看\novs-vsctl show\n```\nB 地做对称配置：netns vm2（10.0.0.2/24）、OVS 网桥 br0、veth 加入 br0、vxlan0 的 remote_ip 改为 A 地 IP、options:key=100。\n\n**（3）验证（2 分）**\n```\nip netns exec vm1 ping -c 4 10.0.0.2\novs-vsctl show\novs-ofctl dump-flows br0\ntcpdump -i vxlan0 -n            # 看到封装的 VXLAN 报文（UDP 4789）\n```\n\n**（4）易错点（3 分，任答 3 个）**\n① veth 两端、OVS 端口都要 up（默认 DOWN）；ip link set … netns 之后宿主机看不到该端，要在 netns 内配 IP 并 up。\n② 两端 VNI（options:key）必须一致，remote_ip 要填对方 VTEP 的 IP；underlay IP 必须先能互通。\n③ 防火墙放行 VXLAN 的 UDP 4789；主机要开启 ip_forward，netns 的默认路由/网关要正确。\n④ MTU：VXLAN 会额外封装 50 字节，注意调小 MTU。\n⑤ 在 netns 内查看/配置都要用 ip netns exec <ns>；可检查 ovs-vsctl show、ovs-ofctl dump-flows 排错。",
  "explain": ""
 },
 {
  "id": "e02",
  "kind": "design",
  "tag": "考点5 · Dockerfile",
  "q": "用 Dockerfile 基于 Ubuntu 构建一个运行 Nginx 的镜像：写出 Dockerfile、构建命令、运行与验证命令，并说明修改 index.html 后重新构建会发生什么。",
  "answer": "**Dockerfile**（放在构建上下文目录，如 ~/nginx-build，含 index.html）：\n```\nFROM ubuntu:22.04\nRUN apt-get update && \\\n    apt-get install -y nginx && \\\n    apt-get clean && \\\n    rm -rf /var/lib/apt/lists/*\nCOPY index.html /var/www/html/index.html\nEXPOSE 80\nCMD [\"nginx\", \"-g\", \"daemon off;\"]\n```\n**构建**：\n```\ndocker build -t my-ubuntu-nginx:1.0 .\n```\n**运行与验证**：\n```\ndocker run -d --rm -p 8080:80 --name nginx-demo my-ubuntu-nginx:1.0\ncurl http://localhost:8080        # 应输出 index.html 的内容\ndocker stop nginx-demo\n```\n**要点**：FROM 指定基础镜像；RUN 安装 nginx 并清理缓存（减小镜像）；COPY 复制网页；EXPOSE 80 声明端口；CMD 用 daemon off 让 nginx 在前台运行（容器才不会立刻退出）。\n修改 index.html 后重新 build：COPY 指令的上下文变了，该层缓存失效、重新构建，其后的层也重新构建（镜像分层缓存机制）。",
  "explain": "",
  "hot": "red"
 },
 {
  "id": "e03",
  "kind": "design",
  "tag": "考点5 · Docker Compose",
  "q": "用 Docker Compose 部署 WordPress（一个 db 服务 + 一个 wordpress 服务）：写出 compose.yaml 的要点，以及启动、访问、停止的命令。",
  "answer": "**compose.yaml**（保存在项目目录）：\n```yaml\nservices:\n  db:\n    image: mariadb:10.6.4-focal\n    command: '--default-authentication-plugin=mysql_native_password'\n    volumes:\n      - db_data:/var/lib/mysql\n    restart: always\n    environment:\n      MYSQL_ROOT_PASSWORD: somewordpress\n      MYSQL_DATABASE: wordpress\n      MYSQL_USER: wordpress\n      MYSQL_PASSWORD: wordpress\n  wordpress:\n    image: wordpress:latest\n    volumes:\n      - wp_data:/var/www/html\n    ports:\n      - \"80:80\"\n    restart: always\n    environment:\n      WORDPRESS_DB_HOST: db:3306\n      WORDPRESS_DB_USER: wordpress\n      WORDPRESS_DB_PASSWORD: wordpress\n      WORDPRESS_DB_NAME: wordpress\nvolumes:\n  db_data:\n  wp_data:\n```\n**命令**：\n```\ndocker compose up -d      # 后台启动\ndocker compose ps         # 查看\n# 浏览器打开 http://localhost\ndocker compose down --volumes   # 停止并清理（--volumes 会删卷）\n```\n**要点**：services 下定义 db 与 wordpress 两个服务；顶层 volumes 声明命名卷 db_data / wp_data；wordpress 用环境变量连 db（主机名就是服务名 db:3306）；端口映射 80:80；restart: always。\n（Compose 会创建默认网络，同一网络内服务名可直接解析为容器 IP。）",
  "explain": "",
  "hot": "red"
 },
 {
  "id": "e04",
  "kind": "design",
  "tag": "考点5 · 私有仓库",
  "q": "设计实验：用 Docker 自建一个私有镜像仓库，把本地 httpd 镜像打标签后推送上去，再从仓库拉取。写出完整步骤和命令。",
  "answer": "**步骤**：\n1. 启动 registry 容器（默认监听 5000）：\n```\ndocker run -d -p 5000:5000 --name my-registry registry:2\n```\n2. 给本地镜像打标签（仓库名:端口/仓库路径:标签）：\n```\ndocker tag httpd:latest localhost:5000/my-httpd:v1\n```\n3. 推送到自建仓库：\n```\ndocker push localhost:5000/my-httpd:v1\n```\n4. 查看仓库目录（确认已推送）：\n```\ncurl http://localhost:5000/v2/_catalog\n```\n5. 从自建仓库拉取：先把本地同名镜像删掉（docker rmi localhost:5000/my-httpd:v1），再\n```\ndocker pull localhost:5000/my-httpd:v1\n```\n6. 若用 HTTP 访问非 localhost 的仓库，要在 /etc/docker/daemon.json 配置 \"insecure-registries\": [\"主机IP:5000\"]，然后 systemctl restart docker。\n注意：-v 把仓库数据挂到宿主机卷，避免容器销毁后数据丢失。",
  "explain": "",
  "hot": "red"
 },
 {
  "id": "e05",
  "kind": "design",
  "tag": "考点11 · 流表编程",
  "q": "在实验四的 OVS 拓扑中（ovs-switch：p0→ofport 100、p1→101、p2→102），设计流表完成：\n（1）屏蔽所有以太网广播与 STP 协议的广播包；\n（2）把从 p0 进来的数据包源 IP 改为 9.181.137.1；\n（3）把所有 ICMP 报文重定向到 p2 端口。\n写出对应的 ovs-ofctl 命令，并说明如何验证。",
  "answer": "**（1）屏蔽广播与 STP**：\n```\novs-ofctl add-flow ovs-switch \"table=0,dl_src=01:00:00:00:00:00/01:00:00:00:00:00,actions=drop\"\novs-ofctl add-flow ovs-switch \"table=0,dl_dst=01:80:c2:00:00:00/ff:ff:ff:ff:ff:f0,actions=drop\"\n```\n（第一条：源 MAC 组播位为 1，匹配广播；第二条：STP 的保留组播地址。）\n**（2）改源 IP**：\n```\novs-ofctl add-flow ovs-switch \"priority=1,idle_timeout=0,in_port=100,actions=mod_nw_src:9.181.137.1,normal\"\n```\n**（3）重定向 ICMP 到 p2**：\n```\novs-ofctl add-flow ovs-switch \"priority=2,idle_timeout=0,dl_type=0x0800,nw_proto=1,actions=output:102\"\n```\n**验证**：`ovs-ofctl dump-flows ovs-switch` 看流表；在 ns1/ns2 上 `ip netns exec ns1 tcpdump -i p1 -n -l -c 3 icmp`；ns0 执行 `ip netns exec ns0 ping -c 3 192.168.2.101`。改源 IP 时 ns1 抓到 9.181.137.1，ping 100% 丢包；重定向后 ns2 的 tcpdump 抓到 ICMP，ping 100% 丢包。\n（注意 del-flows 会删除默认 table-miss，需要补回 `ovs-ofctl add-flow ovs-switch \"priority=0,actions=normal\"`。）",
  "explain": "",
  "hot": "red"
 },
 {
  "id": "c25",
  "kind": "choice",
  "tag": "考点1 · NIST 特征",
  "q": "下列属于 NIST 云计算 5 个基本特征之一的是（　）。",
  "options": [
   "快速弹性",
   "独立硬件",
   "固定带宽",
   "物理隔离"
  ],
  "answer": 0,
  "explain": "5 个基本特征：自助服务、广泛的网络访问、资源池化、快速弹性、计费服务。",
  "hot": "red"
 },
 {
  "id": "c26",
  "kind": "choice",
  "tag": "考点1 · 部署模式",
  "q": "云计算 4 种部署模式中，资源给有共同诉求（安全要求、使命、制度等）的固定几个单位使用的是（　）。",
  "options": [
   "公有云",
   "私有云",
   "社区云",
   "混合云"
  ],
  "answer": 2,
  "explain": "社区云：云端资源给固定几个单位用户使用，这些单位有相同诉求。",
  "hot": "red"
 },
 {
  "id": "c27",
  "kind": "choice",
  "tag": "考点1 · 云计算特点",
  "q": "云计算的 6 个特点不包括（　）。",
  "options": [
   "可靠性较强",
   "服务性",
   "编程便利性",
   "完全离线"
  ],
  "answer": 3,
  "explain": "六个特点：可靠性较强、服务性、可用性高、经济性、多样性服务、编程便利性。"
 },
 {
  "id": "c28",
  "kind": "choice",
  "tag": "考点2 · 虚拟化特性",
  "q": "虚拟化的 4 个特性不包括（　）。",
  "options": [
   "抽象隔离",
   "弹性伸缩",
   "应用封装与迁移",
   "绝对独占硬件"
  ],
  "answer": 3,
  "explain": "虚拟化的四个特性：抽象隔离、弹性伸缩、解耦、应用封装与迁移。",
  "hot": "green"
 },
 {
  "id": "c29",
  "kind": "choice",
  "tag": "考点2 · IaaS 功能",
  "q": "下列不属于 IaaS 主要功能的是（　）。",
  "options": [
   "资源抽象",
   "负载管理",
   "计费管理",
   "源代码托管"
  ],
  "answer": 3,
  "explain": "IaaS 六个主要功能：资源抽象、负载管理、数据管理、资源部署、安全管理、计费管理。",
  "hot": "red"
 },
 {
  "id": "c30",
  "kind": "choice",
  "tag": "考点1 · SaaS",
  "q": "SaaS 目前面临的两大重要问题是（　）。",
  "options": [
   "安全性和标准化",
   "性能与成本",
   "延迟与带宽",
   "兼容性与驱动"
  ],
  "answer": 0,
  "explain": "SaaS 的两大问题：安全性（核心数据不希望第三方负责）、标准化（缺乏统一标准）。",
  "hot": "green"
 },
 {
  "id": "c31",
  "kind": "choice",
  "tag": "考点7 · 参考架构",
  "q": "云计算参考架构自下而上由 6 部分组成，位于最底层的是（　）。",
  "options": [
   "云基础设施",
   "云平台",
   "云应用",
   "云客户端"
  ],
  "answer": 0,
  "explain": "自下而上：云基础设施 → 云存储 → 云平台 → 云应用 → 云服务 → 云客户端。"
 },
 {
  "id": "c32",
  "kind": "choice",
  "tag": "考点7 · 标准研制方向",
  "q": "《云计算综合标准化体系建设指南》的 29 个标准研制方向，4 个部分的数量分布是（　）。",
  "options": [
   "云基础 3、云资源 8、云服务 6、云安全 12",
   "云基础 8、云资源 3、云服务 12、云安全 6",
   "云基础 6、云资源 6、云服务 6、云安全 11",
   "云基础 12、云资源 12、云服务 3、云安全 2"
  ],
  "answer": 0,
  "explain": "29 个标准研制方向：云基础 3、云资源 8、云服务 6、云安全 12。"
 },
 {
  "id": "c33",
  "kind": "choice",
  "tag": "考点7 · 云基础标准",
  "q": "《指南》中「云基础标准」主要包括（　）。",
  "options": [
   "云计算术语、参考架构、指南",
   "关键技术、资源管理、资源运维",
   "服务采购、服务质量、计量计费",
   "安全管理、安全技术、安全基础"
  ],
  "answer": 0,
  "explain": "云基础标准：术语、参考架构、指南；其余三项分别是云资源、云服务、云安全标准的内容。",
  "hot": "green"
 },
 {
  "id": "c34",
  "kind": "choice",
  "tag": "考点16 · OpenFlow 端口",
  "q": "OpenFlow 的保留端口 CONTROLLER 的作用是（　）。",
  "options": [
   "把数据包送交控制器",
   "泛洪到所有端口",
   "从入端口发出",
   "送给本地网络栈"
  ],
  "answer": 0,
  "explain": "CONTROLLER 把数据包送交控制器；ALL 泛洪、IN_PORT 从入端口发出、LOCAL 送本地网络栈。",
  "hot": "red"
 },
 {
  "id": "c35",
  "kind": "choice",
  "tag": "考点16 · 组表",
  "q": "OpenFlow 组表（Group Table）的主要用途是（　）。",
  "options": [
   "组播、负载均衡、容灾备份",
   "计费与认证",
   "域名解析",
   "流量加密"
  ],
  "answer": 0,
  "explain": "组表：组播、负载均衡、容灾备份、聚合；组表类型 all / indirect / select / fast failover。"
 },
 {
  "id": "c36",
  "kind": "choice",
  "tag": "考点16 · 计量表",
  "q": "OpenFlow 计量表（Meter Table）的作用是（　）。",
  "options": [
   "实现 QoS（限速等）",
   "记录端口 MAC",
   "进行拓扑发现",
   "防火墙规则匹配"
  ],
  "answer": 0,
  "explain": "计量表：计量表号、计量带（Meter Bands）、计数器；实现 QoS（限速、DiffServ 等）。"
 },
 {
  "id": "c37",
  "kind": "choice",
  "tag": "考点2 · OVS 组成",
  "q": "Open vSwitch 的三个重要组件是（　）。",
  "options": [
   "ovsdb-server、ovs-vswitchd、Forwarding Path",
   "ovs-vsctl、ovs-ofctl、ovs-appctl",
   "Docker Engine、containerd、runc",
   "Bridge、Port、Interface"
  ],
  "answer": 0,
  "explain": "OVS 三组件：ovsdb-server（数据库）、ovs-vswitchd（核心，管线）、Forwarding Path（内核 datapath）。",
  "hot": "green"
 },
 {
  "id": "c38",
  "kind": "choice",
  "tag": "考点2 · OVS 命令",
  "q": "下列命令中，用于查看/配置 OVS 流表的是（　）。",
  "options": [
   "ovs-vsctl",
   "ovs-ofctl",
   "ovs-appctl",
   "ovsdb-tool"
  ],
  "answer": 1,
  "explain": "ovs-vsctl 配置数据库（网桥、端口）；ovs-ofctl 管流表；ovs-appctl 管理 ovs-vswitchd；ovsdb-tool 管数据库文件。",
  "hot": "green"
 },
 {
  "id": "c39",
  "kind": "choice",
  "tag": "考点15 · SDN 控制器",
  "q": "SDN 控制器的「南向网络控制」主要包括（　）。",
  "options": [
   "链路发现与拓扑管理、策略制定与表项下发",
   "计费与认证",
   "DNS 与 DHCP",
   "网页渲染与存储"
  ],
  "answer": 0,
  "explain": "南向网络控制：链路发现和拓扑管理；策略制定和表项下发（主动 / 被动）。",
  "hot": "red"
 },
 {
  "id": "c40",
  "kind": "choice",
  "tag": "考点20 · 北向接口",
  "q": "SDN 北向接口的主流实现方式是（　）。",
  "options": [
   "REST API",
   "SNMP",
   "Telnet",
   "FTP"
  ],
  "answer": 0,
  "explain": "北向接口主流实现：REST API（Ryu、Floodlight、OpenDaylight）；也有 RPC、Java API、SOAP 等。",
  "hot": "red"
 },
 {
  "id": "c41",
  "kind": "choice",
  "tag": "考点20 · REST 约束",
  "q": "REST 的「无状态（Stateless）」约束是指（　）。",
  "options": [
   "每个请求必须包含服务器处理该请求所需的全部信息",
   "服务器必须保存会话状态",
   "响应不能缓存",
   "必须使用 HTTPS"
  ],
  "answer": 0,
  "explain": "无状态：每个请求必须包含服务器处理该请求所需的全部信息，服务器不保存会话上下文。",
  "hot": "red"
 },
 {
  "id": "c42",
  "kind": "choice",
  "tag": "考点5 · UnionFS",
  "q": "Docker 镜像分层与容器可写层利用的是（　）。",
  "options": [
   "UnionFS（联合文件系统）",
   "NFS",
   "iSCSI",
   "RPC"
  ],
  "answer": 0,
  "explain": "UnionFS 联合文件系统：镜像只读分层叠加，容器层可写，写时复制（COW）。",
  "hot": "red"
 },
 {
  "id": "c43",
  "kind": "choice",
  "tag": "考点5 · docker build",
  "q": "构建镜像命令正确的是（　）。",
  "options": [
   "docker build -t my-nginx:1.0 .",
   "docker build my-nginx",
   "docker run -t build",
   "docker pull build"
  ],
  "answer": 0,
  "explain": "docker build -t 名字:标签 .（最后的 . 表示构建上下文）。",
  "hot": "red"
 },
 {
  "id": "c44",
  "kind": "choice",
  "tag": "考点5 · Compose",
  "q": "用 Docker Compose 在后台启动整个项目的命令是（　）。",
  "options": [
   "docker compose up -d",
   "docker compose start -f",
   "docker ps",
   "docker run -d"
  ],
  "answer": 0,
  "explain": "docker compose up -d 后台启动；docker compose down --volumes 停止并清理。",
  "hot": "red"
 },
 {
  "id": "c45",
  "kind": "choice",
  "tag": "考点5 · Swarm 端口",
  "q": "Docker Swarm 的集群管理端口是（　）。",
  "options": [
   "2377/tcp",
   "4789/udp",
   "7946/udp",
   "6653/tcp"
  ],
  "answer": 0,
  "explain": "Swarm：2377/tcp 集群管理、7946/udp 节点通信、4789/udp overlay 网络。"
 },
 {
  "id": "c46",
  "kind": "choice",
  "tag": "考点5 · Dockerfile CMD",
  "q": "Dockerfile 中 CMD [\"nginx\", \"-g\", \"daemon off;\"] 的作用是（　）。",
  "options": [
   "让 nginx 在前台运行，容器不退出",
   "让 nginx 在后台运行",
   "定义镜像名",
   "开放 80 端口"
  ],
  "answer": 0,
  "explain": "daemon off 让 nginx 前台运行，容器才不会立刻退出（容器需要前台进程）。",
  "hot": "red"
 },
 {
  "id": "c47",
  "kind": "choice",
  "tag": "考点12 · 排错",
  "q": "实验四中 OVS 与 Floodlight 连接反复断开，正确的解决方法是（　）。",
  "options": [
   "ovs-vsctl set Bridge ovs-switch protocols=OpenFlow13",
   "重启 Mininet",
   "把控制器端口改为 8080",
   "删除所有流表"
  ],
  "answer": 0,
  "explain": "OVS 3.3.9 默认协商到 OF 1.4/1.5，Floodlight 1.2 只支持 1.3 → 限制 protocols=OpenFlow13。"
 },
 {
  "id": "c48",
  "kind": "choice",
  "tag": "考点11 · table-miss",
  "q": "OpenFlow 流表中 table-miss（优先级最低）表项的 priority 通常是（　）。",
  "options": [
   "0",
   "1",
   "32768",
   "65535"
  ],
  "answer": 0,
  "explain": "table-miss 优先级为 0；priority 越大越优先；数值 65535 常见于端口号 CONTROLLER。",
  "hot": "red"
 },
 {
  "id": "c49",
  "kind": "choice",
  "tag": "考点17 · VLAN",
  "q": "执行 ovs-vsctl set Port p1 tag=101 后，端口 p1 成为（　）。",
  "options": [
   "VLAN 101 的 access 口",
   "VLAN 101 的 trunk 口",
   "镜像端口",
   "链路聚合口"
  ],
  "answer": 0,
  "explain": "set Port p1 tag=101 把 p1 设为 VLAN 101 的 access 口；出方向打 tag、入方向剥 tag。"
 },
 {
  "id": "c50",
  "kind": "choice",
  "tag": "考点11 · 流表动作",
  "q": "ovs-ofctl add-flow 的 action「mod_nw_src:9.181.137.1」表示（　）。",
  "options": [
   "把源 IP 地址改为 9.181.137.1",
   "把目的 IP 改为 9.181.137.1",
   "丢弃广播",
   "打 VLAN tag"
  ],
  "answer": 0,
  "explain": "mod_nw_src 修改源 IPv4 地址；实验里 ns1 抓到 9.181.137.1 > 192.168.2.101 的 ICMP。",
  "hot": "red"
 },
 {
  "id": "c51",
  "kind": "choice",
  "tag": "考点17 · trace",
  "q": "ofproto/trace 输出的 Datapath actions 中出现 push_vlan(vid=101,pcp=0)，表示（　）。",
  "options": [
   "给报文加上 VLAN 101 的标签",
   "剥掉 VLAN 标签",
   "丢弃报文",
   "修改源 IP"
  ],
  "answer": 0,
  "explain": "push_vlan 打 tag（mod_vlan_vid:101 或 access 口出方向自动打 tag）；pop_vlan 剥 tag。",
  "hot": "red"
 },
 {
  "id": "c52",
  "kind": "choice",
  "tag": "考点17 · VXLAN",
  "q": "VXLAN 的 VNI 字段有多少位？",
  "options": [
   "24 位",
   "12 位",
   "16 位",
   "32 位"
  ],
  "answer": 0,
  "explain": "VNI 24 位；VXLAN 用 UDP 4789；VTEP 是隧道端点。"
 },
 {
  "id": "c53",
  "kind": "choice",
  "tag": "考点13 · Mininet",
  "q": "用 Mininet 连接已运行的外部 Floodlight 控制器，正确命令是（　）。",
  "options": [
   "mn --controller=remote,ip=127.0.0.1,port=6653",
   "mn --controller=none",
   "mn --switch ovs",
   "mn -c"
  ],
  "answer": 0,
  "explain": "mn --controller=remote,ip=…,port=6653 连外部控制器；mn -c 清理残留。",
  "hot": "green"
 },
 {
  "id": "j25",
  "kind": "judge",
  "tag": "考点1 · 云计算",
  "q": "云计算是继 20 世纪 80 年代大型机到客户端-服务器之后的又一次巨变。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "正确（云第一讲原文）。"
 },
 {
  "id": "j26",
  "kind": "judge",
  "tag": "考点1 · NIST 特征",
  "q": "NIST 的 5 个关键基本特征中包括「计费服务」。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "正确。五大特征含计费服务。",
  "hot": "red"
 },
 {
  "id": "j27",
  "kind": "judge",
  "tag": "考点1 · 云计算特点",
  "q": "云计算的 6 个特点包括：可靠性较强、服务性、可用性高、经济性、多样性服务、编程便利性。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "正确，与课件一致。"
 },
 {
  "id": "j28",
  "kind": "judge",
  "tag": "考点3 · 全虚拟化",
  "q": "全虚拟化的代表产品有 VMware Workstation 和早期版本的 VMware ESX。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "正确，全虚拟化不需要修改客户 OS。",
  "hot": "green"
 },
 {
  "id": "j29",
  "kind": "judge",
  "tag": "考点3 · 半虚拟化",
  "q": "半虚拟化的典型代表是 Xen PV，它需要修改客户操作系统。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "正确。",
  "hot": "green"
 },
 {
  "id": "j30",
  "kind": "judge",
  "tag": "考点1 · IaaS",
  "q": "IaaS 用户不需要管理底层基础设施，但能控制操作系统的选择和存储空间。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "正确（IaaS 用户可控制 OS 选择、存储空间、部署的应用等）。",
  "hot": "red"
 },
 {
  "id": "j31",
  "kind": "judge",
  "tag": "考点8 · 产业链",
  "q": "中国云计算产业链的基础设施层处于产业链下游。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 1,
  "explain": "错误：基础设施层、平台与软件层在上游，运行支撑层在中游，应用服务层在下游。"
 },
 {
  "id": "j32",
  "kind": "judge",
  "tag": "考点7 · 生态系统",
  "q": "我国云计算生态系统主要涉及硬件、软件、服务、网络、安全 5 个方面。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "正确。"
 },
 {
  "id": "j33",
  "kind": "judge",
  "tag": "考点15 · 控制器任务",
  "q": "SDN 控制器有两个任务：将 SDN 应用层的请求转换到 SDN Datapath；为 SDN 应用提供底层网络的抽象模型。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "正确，是控制平面的两个任务。",
  "hot": "red"
 },
 {
  "id": "j34",
  "kind": "judge",
  "tag": "考点11 · table-miss",
  "q": "OpenFlow 流表中 table-miss 表项的 priority 通常为 0。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "正确。",
  "hot": "red"
 },
 {
  "id": "j35",
  "kind": "judge",
  "tag": "考点16 · 流表项",
  "q": "OpenFlow 1.3 的流表项包含匹配域、优先级、计数器、指令集、计时器、Cookie、Flags。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "正确（1.3/1.4 流表项结构）。",
  "hot": "red"
 },
 {
  "id": "j36",
  "kind": "judge",
  "tag": "考点2 · OVS 命令",
  "q": "ovs-vsctl 用于配置 OpenFlow 流表；ovs-ofctl 用于配置网桥和端口。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 1,
  "explain": "错误，反了：ovs-vsctl 配网桥/端口（数据库），ovs-ofctl 管流表。",
  "hot": "green"
 },
 {
  "id": "j37",
  "kind": "judge",
  "tag": "考点13 · Mininet",
  "q": "mn -c 可以清理 Mininet 残留的网桥和进程。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "正确。",
  "hot": "green"
 },
 {
  "id": "j38",
  "kind": "judge",
  "tag": "考点5 · Docker 端口",
  "q": "docker run -d -p 8080:80 my-nginx 会把容器的 80 端口映射到宿主机的 8080 端口。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "正确：-p 宿主机端口:容器端口。",
  "hot": "red"
 },
 {
  "id": "j39",
  "kind": "judge",
  "tag": "考点5 · Dockerfile",
  "q": "Dockerfile 里的 EXPOSE 指令会真的在宿主机上开放端口。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 1,
  "explain": "错误：EXPOSE 只是声明/文档，真正映射靠 docker run -p。",
  "hot": "red"
 },
 {
  "id": "j40",
  "kind": "judge",
  "tag": "考点5 · Compose",
  "q": "在 Docker Compose 的同一默认网络里，服务名可以直接解析为容器 IP。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "正确。",
  "hot": "red"
 },
 {
  "id": "j41",
  "kind": "judge",
  "tag": "考点5 · Swarm",
  "q": "Docker Swarm 的集群管理端口是 2377/tcp。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "正确：2377/tcp 管理、7946/udp 节点通信、4789/udp overlay。"
 },
 {
  "id": "j42",
  "kind": "judge",
  "tag": "考点17 · VXLAN",
  "q": "VXLAN 的 VTEP 是隧道的端点，负责封装解封装二层帧。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "正确。"
 },
 {
  "id": "j43",
  "kind": "judge",
  "tag": "考点17 · VXLAN",
  "q": "VXLAN 两端配置的 options:key（VNI）必须一致才能互通。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "正确。"
 },
 {
  "id": "j44",
  "kind": "judge",
  "tag": "考点15 · 北向接口",
  "q": "ONF 的北向接口已经形成业界公认的统一标准。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 1,
  "explain": "错误：北向接口的标准化尚未形成业界公认标准。",
  "hot": "red"
 },
 {
  "id": "j45",
  "kind": "judge",
  "tag": "考点14 · OpenFlow 消息",
  "q": "OpenFlow 的 Hello 消息属于 Symmetric 消息。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "正确。",
  "hot": "red"
 },
 {
  "id": "j46",
  "kind": "judge",
  "tag": "考点14 · OpenFlow 消息",
  "q": "OpenFlow 的 Flow-Mod 属于 Controller-to-Switch 消息。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "正确（属于 Modify-State）。",
  "hot": "red"
 },
 {
  "id": "j47",
  "kind": "judge",
  "tag": "考点15 · 北向接口",
  "q": "SDN 北向接口的典型实现是 SNMP。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 1,
  "explain": "错误：北向接口主流是 REST API。",
  "hot": "red"
 },
 {
  "id": "j48",
  "kind": "judge",
  "tag": "考点11 · 流表",
  "q": "在实验四中，ovs-ofctl del-flows 会删掉默认的 table-miss，需要补回 priority=0,actions=normal，否则报文会被丢弃。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "正确（我们实验中的真实踩坑）。",
  "hot": "red"
 },
 {
  "id": "j49",
  "kind": "judge",
  "tag": "考点11 · trace",
  "q": "ovs-appctl ofproto/trace 可以在不发真实数据包的情况下，推算报文在交换机中的处理过程。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "正确。",
  "hot": "red"
 },
 {
  "id": "j50",
  "kind": "judge",
  "tag": "考点20 · REST",
  "q": "在 RESTful 规范中，PATCH 用于更新资源的部分属性。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "正确。",
  "hot": "red"
 },
 {
  "id": "j51",
  "kind": "judge",
  "tag": "考点14 · OpenFlow 消息",
  "q": "OpenFlow 的 Packet-out 由控制器发出，会让交换机从指定端口发送数据包。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "正确（对应 Send-Packet，Controller-to-Switch）。",
  "hot": "red"
 },
 {
  "id": "j52",
  "kind": "judge",
  "tag": "考点16 · 多级流表",
  "q": "OpenFlow 1.0 就支持多级流表。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 1,
  "explain": "错误：1.0 是单流表；1.1 起多级流表（流水线）+ 组表。",
  "hot": "red"
 },
 {
  "id": "j54",
  "kind": "judge",
  "tag": "考点5 · 容器",
  "q": "容器对文件的修改写入可写层，不影响镜像本身，也不影响其他容器。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 0,
  "explain": "正确（写时复制、可写容器层）。",
  "hot": "red"
 },
 {
  "id": "j55",
  "kind": "judge",
  "tag": "考点12 · 流表下发",
  "q": "Floodlight 的 staticflowentrypusher 属于被动（反应式）下发方式。",
  "options": [
   "正确",
   "错误"
  ],
  "answer": 1,
  "explain": "错误：它是提前下发（主动 / Proactive）；Packet-in 触发的才是被动。",
  "hot": "red"
 },
 {
  "id": "s21",
  "kind": "short",
  "tag": "考点1 · 云计算特点",
  "q": "写出云计算的 6 个特点，以及云计算演化的 4 个阶段。",
  "answer": "**6 个特点**：可靠性较强、服务性、可用性高、经济性、多样性服务、编程便利性。\n**演化 4 阶段**：电厂模式 → 效用计算 → 网格计算 → 云计算。\n（发展阶段 5 个：理论完善 1959–2005 → 发展准备 2006–2009 → 稳步成长 2010–2012 → 高速发展 2013–2016 → 成熟稳定 2017–至今。）",
  "explain": ""
 },
 {
  "id": "s22",
  "kind": "short",
  "tag": "考点2 · IaaS 功能 / SaaS",
  "q": "简述 IaaS 的 6 个主要功能，以及 SaaS 的主要优点和面临的两大问题。",
  "answer": "**IaaS 的 6 个主要功能**：资源抽象、负载管理、数据管理、资源部署、安全管理、计费管理。\n**SaaS 优点**：成本低、迭代快、种类丰富。技术上——部署简单、无需购买硬件、无需 IT 人员；投资上——按月费、不用一次性投入；维护上——无需专门维护人员，可专注核心业务。\n**SaaS 面临的两大问题**：① 安全性（企业核心数据不希望由第三方负责）；② 标准化（缺乏统一标准）。",
  "explain": "",
  "hot": "red"
 },
 {
  "id": "s23",
  "kind": "short",
  "tag": "考点15 · SDN 四平面",
  "q": "写出 ONF SDN 体系的四个平面及各自作用，并说明 SDN 控制器的两个任务。",
  "answer": "**四个平面**：\n① 数据平面（转发平面）：由网元 → SDN Datapath 组成，负责转发和处理数据，多级流表驱动的转发模型；\n② 控制平面：SDN 控制器（网络操作系统），两个任务：**将 SDN 应用层的请求转换到 SDN Datapath**；**为 SDN 应用提供底层网络的抽象模型（状态或事件）**；\n③ 应用平面：SDN 应用逻辑 + 北向接口驱动，通过北向接口与控制器交互；\n④ 管理平面：负责网络设备的管理（配置、监控等）。\n两大接口：南向接口 CDPI（如 OpenFlow）；北向接口 NBI（主流 REST API）。",
  "explain": "",
  "hot": "red"
 },
 {
  "id": "s24",
  "kind": "short",
  "tag": "考点13 · Mininet 命令",
  "q": "写出 Mininet 连接外部控制器的命令及常用参数、交互命令。",
  "answer": "**连接外部控制器**：`mn --controller=remote,ip=127.0.0.1,port=6653`\n**常用参数**：--topo linear,3（拓扑）、--switch ovsk（OVS 交换机）、--mac、--observe-links（自动下发 LLDP 发现拓扑）。\n**交互命令**：nodes、links、net、dump、pingall、pingallfull、iperf、h1 ping h2、xterm h1、exit。\n**清理**：mn -c。",
  "explain": "",
  "hot": "green"
 },
 {
  "id": "a04",
  "kind": "analysis",
  "tag": "考点16 · 多级流表",
  "q": "结合 OpenFlow 1.3 的流水线（多级流表）回答：\n（1）说明一个报文从 table 0 开始的匹配过程（命中 / 未命中）；\n（2）写出流表项包括哪些字段；\n（3）table-miss 的作用是什么？",
  "answer": "**（1）匹配过程**：报文进入交换机后从 table 0 开始，按优先级从高到低逐条匹配。命中某流表项则更新计数器并执行其指令集：Apply-Actions（立即执行动作）、Write-Actions（写入动作集）、Write-Metadata、Goto-Table（跳到指定表继续匹配）、Clear-Actions、Meter 等；若该表没有匹配项，则查 table-miss 表项（priority=0，匹配所有）。\n**（2）流表项字段**（OF1.3/1.4）：匹配域、优先级、计数器、指令集、计时器、Cookie、Flags。\n**（3）table-miss 的作用**：当所有正常流表项都未命中时提供的兜底处理，动作可以是送控制器（CONTROLLER → Packet-in）、Goto-Table 或丢弃（DROP）；若没有 table-miss 表项，则默认丢弃。\n补充：OpenFlow 1.0 是单流表；1.1 起多级流表（流水线）＋组表；1.3 起计量表。",
  "explain": "",
  "hot": "red"
 },
 {
  "id": "a05",
  "kind": "analysis",
  "tag": "考点17 · VXLAN 排错",
  "q": "两地 VTEP 已用 OVS 建好 VXLAN 隧道（options:key=100），但两边的 ns 内 ping 对端不通。请列出至少 3 个可能原因和对应的排查命令 / 方法。",
  "answer": "可能的排查方向（任答 3 个）：\n① veth 两端或 OVS 端口/网桥没 up（默认 DOWN）→ `ip link`、`ip netns exec ns ip link`、`ovs-vsctl show`；\n② remote_ip 写错（应为对端 VTEP 的 IP）或两端 VNI（options:key）不一致 → `ovs-vsctl list interface vxlan0`；\n③ underlay 的 IP 网不通（VTEP 之间 ping 不通）→ 在宿主机 ping 对端 VTEP IP；\n④ 防火墙拦截了 VXLAN 的 UDP 4789 → iptables / firewall 检查放行；\n⑤ 主机未开 ip_forward，ns 的默认路由/网关 / IP 配错 → `ip route`、`sysctl net.ipv4.ip_forward`、`ip netns exec ns ip addr`；\n⑥ MTU 太小（VXLAN 会多封装 50 字节）→ 调小 MTU 或找支持大包；\n⑦ 用 `tcpdump -i vxlan0 -n` 看有没有封装后的 VXLAN 报文，在 `ovs-ofctl dump-flows br0` 看端口。",
  "explain": ""
 },
 {
  "id": "e06",
  "kind": "design",
  "tag": "考点17 · VLAN 与 trace",
  "q": "在实验四的 OVS 拓扑中（p0=ofport 100、p1=101、p2=102），把 p1 设为 VLAN 101 的 access 口，并让从 p0 进入的无 tag 报文打上 VLAN 101 的 tag。写出配置命令，并说明用 ofproto/trace 正向（p0→p1）和反向（p1→p0）追踪会看到什么。",
  "answer": "**命令**：\n```\novs-vsctl set Port p1 tag=101\novs-ofctl add-flow ovs-switch \"priority=3,in_port=100,dl_vlan=0xffff,actions=mod_vlan_vid:101,normal\"\novs-appctl ofproto/trace ovs-switch \"in_port=100,dl_src=<p0_MAC>,dl_dst=<p1_MAC>\" -generate\n```\n**正向 trace**：命中 priority=3 的流表项 → 执行 `mod_vlan_vid:101` → NORMAL；Datapath actions 中出现 `push_vlan(vid=101,pcp=0)`。\n**反向 trace**（in_port=101）：走默认 priority=0 NORMAL；因 p1 是 VLAN 101 的 access 口，出方向自动打 tag → 同样出现 `push_vlan(vid=101,pcp=0)`。\n对比：正向靠**流表显式**打 tag；反向靠**端口配置自动**打 tag。",
  "explain": ""
 },
 {
  "id": "e07",
  "kind": "design",
  "tag": "考点5 · Compose HAProxy",
  "q": "用 Docker Compose 做一个 Web 负载均衡应用：HAProxy 做负载均衡，后端两个 httpd（web1、web2）。写出目录结构、haproxy.cfg 与 compose.yaml 的要点、启动与验证命令。",
  "answer": "**目录**：`web-haproxy/` 下 `compose.yaml`、`haproxy/haproxy.cfg`、`web1/index.html`、`web2/index.html`。\n**haproxy.cfg 要点**：`frontend http-in / bind *:80 / default_backend servers`；`backend servers / balance roundrobin / server web1 web1:80 check / server web2 web2:80 check`；可加 `listen stats / bind *:8080 / stats enable / stats uri /haproxy?stats`。\n**compose.yaml 要点**：\n```yaml\nservices:\n  haproxy:\n    image: haproxy:2.6\n    volumes: ['./haproxy/haproxy.cfg:/usr/local/etc/haproxy/haproxy.cfg']\n    ports: ['80:80','8080:8080']\n    depends_on: [web1, web2]\n  web1:\n    image: httpd:2.4\n    volumes: ['./web1:/usr/local/apache2/htdocs']\n  web2:\n    image: httpd:2.4\n    volumes: ['./web2:/usr/local/apache2/htdocs']\n```\n**启动验证**：`cd web-haproxy && docker compose up -d`；多次访问 http://localhost 看到 Web1/Web2 轮询；http://localhost:8080/haproxy?stats 看状态；`docker compose down --volumes` 清理。",
  "explain": "",
  "hot": "red"
 },
 {
  "id": "e08",
  "kind": "design",
  "tag": "考点5 · Swarm",
  "q": "用 Docker Swarm 在三台 Linux 主机上部署一个 3 副本的 nginx 服务，并演示扩容、滚动更新和清理。写出命令。",
  "answer": "**初始化集群**（manager）：`docker swarm init --advertise-addr <MANAGER_IP>`（记下 join 令牌）\n**加入节点**（worker1/worker2）：`docker swarm join --token <TOKEN> <MANAGER_IP>:2377`\n**查看节点**：`docker node ls`（Manager / Worker，状态 Ready）\n**部署服务**：`docker service create --name web --replicas 3 -p 80:80 nginx`\n**查看**：`docker service ls`、`docker service ps web`、`curl <任意节点IP>`（Routing Mesh 负载均衡）\n**扩容**：`docker service scale web=5`\n**滚动更新**：`docker service update --image nginx:1.25 --update-parallelism 2 --update-delay 10s web`\n**清理**：`docker service rm web`；worker `docker swarm leave`；manager `docker swarm leave --force`\n端口：2377/tcp（管理）、7946/udp（节点通信）、4789/udp（overlay）。",
  "explain": ""
 }
];
