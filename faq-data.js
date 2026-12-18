window.FAQ_DATA = {
 "updated": "2026-12-16",
 "categories": [
  {
   "id": "flash",
   "en": "Flashing & Recovery",
   "zh": "刷机与恢复",
   "icon": "ph-rocket-launch"
  },
  {
   "id": "camera",
   "en": "Cameras",
   "zh": "相机",
   "icon": "ph-camera"
  },
  {
   "id": "system",
   "en": "System & Storage",
   "zh": "系统与存储",
   "icon": "ph-hard-drive"
  },
  {
   "id": "jetpack",
   "en": "JetPack & Software",
   "zh": "JetPack 与软件",
   "icon": "ph-code"
  },
  {
   "id": "hardware",
   "en": "Hardware & BSP",
   "zh": "硬件与 BSP",
   "icon": "ph-wrench"
  }
 ],
 "items": [
  {
   "id": "wiki-faq-q1",
   "cat": "flash",
   "src": "wiki",
   "q": {
    "en": "Q1: Troubleshooting Installation",
    "zh": "Q1：安装故障排查"
   },
   "a": {
    "en": "Many installation failures share common causes. Check the summary table to identify the failed component, open the failed group, and view the Terminal tab for the exact error and recovery steps. [Wiki guide](https://wiki.seeedstudio.com/Troubleshooting_Installation/)",
    "zh": "安装失败通常有共同原因。请查看汇总表定位失败的组件，展开失败分组，并查看 Terminal 标签页获取具体报错与恢复步骤。[Wiki 指南](https://wiki.seeedstudio.com/Troubleshooting_Installation/)"
   },
   "url": "https://wiki.seeedstudio.com/Jetson_FAQ/#q1-troubleshooting-installation"
  },
  {
   "id": "wiki-faq-q6",
   "cat": "flash",
   "src": "wiki",
   "q": {
    "en": "Q6: Common flashing errors during Jetson flashing.",
    "zh": "Q6：Jetson 刷机过程中常见的刷写错误。"
   },
   "a": {
    "en": "Common flashing errors include USB reconnection/timeouts, NFS mount failures, missing flashing tools, host environment issues, and first-boot OEM setup. Use a dedicated physical Ubuntu host rather than a VM, Docker, or WSL. [Wiki guide](https://wiki.seeedstudio.com/usb_timeout_during_flash/)",
    "zh": "常见刷写错误包括 USB 重连/超时、NFS 挂载失败、刷写工具缺失、主机环境问题以及首次启动 OEM 设置。请使用独立的物理 Ubuntu 主机，而不是虚拟机、Docker 或 WSL。[Wiki 指南](https://wiki.seeedstudio.com/usb_timeout_during_flash/)"
   },
   "url": "https://wiki.seeedstudio.com/Jetson_FAQ/#q6-common-flashing-errors-during-jetson-flashing"
  },
  {
   "id": "wiki-faq-q7",
   "cat": "flash",
   "src": "wiki",
   "q": {
    "en": "Q7: I cannot use USB-A port, Ethernet port or no HDMI dispaly after flashing the device.",
    "zh": "Q7：刷机后无法使用 USB-A、以太网接口，或没有 HDMI 显示。"
   },
   "a": {
    "en": "Verify the image checksum, then make sure the driver patch was copied/applied to `Linux_for_tegra` with `sudo` and recursive copy (`-r`). If USB, Ethernet, or HDMI still fails, re-flash JetPack.",
    "zh": "先校验镜像 checksum，然后确认驱动补丁已使用 `sudo` 和递归复制（`-r`）正确复制/应用到 `Linux_for_tegra`。若 USB、以太网或 HDMI 仍失效，请重新刷写 JetPack。"
   },
   "url": "https://wiki.seeedstudio.com/Jetson_FAQ/#q7-i-cannot-use-usb-a-port-ethernet-port-or-no-hdmi-dispaly-after-flashing-the-device"
  },
  {
   "id": "wiki-faq-q12",
   "cat": "flash",
   "src": "wiki",
   "q": {
    "en": "Q13: Why is it that sometimes after completing the flashing process on Jetson, the system fails to boot from the SSD?",
    "zh": "Q13：为什么 Jetson 完成刷机后，有时系统无法从 SSD 启动？"
   },
   "a": {
    "en": "Some SSDs can fail to boot under JetPack 5 even after a successful flash, likely due to filesystem incompatibility or incomplete wiping. Follow the documented fix; the issue has not been observed on JetPack 6. [Wiki guide](https://wiki.seeedstudio.com/issue_of_jetpack5_failing_to_boot_from_certain_ssd/)",
    "zh": "某些 SSD 即使刷写成功，在 JetPack 5 下仍可能无法启动，原因可能是文件系统不兼容或擦除不完整。请按文档修复；JetPack 6 上尚未观察到该问题。[Wiki 指南](https://wiki.seeedstudio.com/issue_of_jetpack5_failing_to_boot_from_certain_ssd/)"
   },
   "url": "https://wiki.seeedstudio.com/Jetson_FAQ/#q13-why-is-it-that-sometimes-after-completing-the-flashing-process-on-jetson-the-system-fails-to-boot-from-the-ssd"
  },
  {
   "id": "wiki-faq-q17",
   "cat": "flash",
   "src": "wiki",
   "q": {
    "en": "Q18：How to encrypt the disk of Jetson before flashing the image?",
    "zh": "Q18：如何在刷写镜像前加密 Jetson 磁盘？"
   },
   "a": {
    "en": "Disk encryption must be configured during flashing; rebuild the image source with encryption enabled, then re-flash the system. The guide uses L4T 36.4.3 and reComputer J401 as an example. [Wiki guide](https://wiki.seeedstudio.com/how_to_encrypt_the_disk_for_jetson/)",
    "zh": "磁盘加密必须在刷机时配置：开启加密重新构建镜像源码，然后重新刷写系统。该指南以 L4T 36.4.3 与 reComputer J401 为例。[Wiki 指南](https://wiki.seeedstudio.com/how_to_encrypt_the_disk_for_jetson/)"
   },
   "url": "https://wiki.seeedstudio.com/Jetson_FAQ/#q18how-to-encrypt-the-disk-of-jetson-before-flashing-the-image"
  },
  {
   "id": "wiki-faq-q19",
   "cat": "flash",
   "src": "wiki",
   "q": {
    "en": "Q20： I did not modify anything related to the Jetson kernel, but during boot the Jetson reported a UUID-related error and then entered the recovery terminal.",
    "zh": "Q20：我没有修改任何 Jetson 内核相关配置，但启动时 Jetson 报 UUID 相关错误并进入恢复终端。"
   },
   "a": {
    "en": "A UUID error during boot means the user partition could not be accessed, causing repeated failures and dropping into the recovery terminal. Follow the guide to recover the partition from the recovery environment. [Wiki guide](https://wiki.seeedstudio.com/deal_the_issue_of_UUID/)",
    "zh": "启动时出现 UUID 错误表示无法访问 user 分区，导致反复失败并进入恢复终端。请按指南从恢复环境修复分区。[Wiki 指南](https://wiki.seeedstudio.com/deal_the_issue_of_UUID/)"
   },
   "url": "https://wiki.seeedstudio.com/Jetson_FAQ/#q20-i-did-not-modify-anything-related-to-the-jetson-kernel-but-during-boot-the-jetson-reported-a-uuid-related-error-and-then-entered-the-recovery-terminal"
  },
  {
   "id": "wiki-faq-q24",
   "cat": "flash",
   "src": "wiki",
   "q": {
    "en": "Q25: Why can selected reComputer/reServer devices running JetPack 5.1.3 stop booting after repeated startups, and how can I fix it?",
    "zh": "Q25：为什么部分运行 JetPack 5.1.3 的 reComputer/reServer 在多次启动后会停止启动？如何修复？"
   },
   "a": {
    "en": "An upstream NVIDIA UEFI bug in JetPack 5.1.3 and earlier can corrupt the Orin OP-TEE partition after repeated startup cycles on selected reComputer/reServer devices. Apply the documented fix for your affected model. [Wiki guide](https://wiki.seeedstudio.com/jetpack5_uefi_boot_failure_fix/)",
    "zh": "JetPack 5.1.3 及更早版本中的上游 NVIDIA UEFI 缺陷，在部分 reComputer/reServer 上反复启动后可能损坏 Orin OP-TEE 分区。请按对应受影响型号的文档进行修复。[Wiki 指南](https://wiki.seeedstudio.com/jetpack5_uefi_boot_failure_fix/)"
   },
   "url": "https://wiki.seeedstudio.com/Jetson_FAQ/#q25-why-can-selected-recomputerreserver-devices-running-jetpack-513-stop-booting-after-repeated-startups-and-how-can-i-fix-it"
  },
  {
   "id": "wiki-faq-q3",
   "cat": "camera",
   "src": "wiki",
   "q": {
    "en": "Q3: How to solve the compatibility issue between reComputer and VEYE camera?",
    "zh": "Q3：如何解决 reComputer 与 VEYE 相机的兼容性问题？"
   },
   "a": {
    "en": "The issue traces to a firmware problem in the USB hub chip. Follow the SSH-based firmware upgrade steps, keeping external devices disconnected during the update. [Wiki guide](https://wiki.seeedstudio.com/Solution_for_the_Compatibility_Issue_between_reComputer_and_VEYE_Camera/)",
    "zh": "问题源于 USB Hub 芯片的固件问题。请按基于 SSH 的固件升级步骤操作，升级期间保持外设断开。[Wiki 指南](https://wiki.seeedstudio.com/Solution_for_the_Compatibility_Issue_between_reComputer_and_VEYE_Camera/)"
   },
   "url": "https://wiki.seeedstudio.com/Jetson_FAQ/#q3-how-to-solve-the-compatibility-issue-between-recomputer-and-veye-camera"
  },
  {
   "id": "wiki-faq-q4",
   "cat": "camera",
   "src": "wiki",
   "q": {
    "en": "Q4: How to solve the compatibility issue between IMX477 Camera and A603 carrier board?",
    "zh": "Q4：如何解决 IMX477 相机与 A603 载板的兼容性问题？"
   },
   "a": {
    "en": "Use the matched IMX477 driver package with the JetPack 5.1.2 BSP for the A603 carrier board, then re-flash the JetPack system. [Wiki guide](https://wiki.seeedstudio.com/Use_IMX477_Camera_with_A603_Jetson_Carrier_Board/)",
    "zh": "为 A603 载板使用 JetPack 5.1.2 BSP 配套的 IMX477 驱动包，然后重新刷写 JetPack 系统。[Wiki 指南](https://wiki.seeedstudio.com/Use_IMX477_Camera_with_A603_Jetson_Carrier_Board/)"
   },
   "url": "https://wiki.seeedstudio.com/Jetson_FAQ/#q4-how-to-solve-the-compatibility-issue-between-imx477-camera-and-a603-carrier-board"
  },
  {
   "id": "wiki-faq-q20",
   "cat": "camera",
   "src": "wiki",
   "q": {
    "en": "Q21: How to use the IMX219 camera on NVIDIA Jetson devices?",
    "zh": "Q21：如何在 NVIDIA Jetson 设备上使用 IMX219 相机？"
   },
   "a": {
    "en": "The IMX219 is an 8 MP CMOS sensor using a 15-pin CSI ribbon cable. Power off the Jetson completely before connecting it, align the cable contacts with the carrier board, and lock the CSI connector latch. [Wiki guide](https://wiki.seeedstudio.com/how_to_use_camera_imx219/)",
    "zh": "IMX219 是一款 800 万像素 CMOS 传感器，使用 15-pin CSI 排线。连接前请完全关闭 Jetson 电源，将排线触点对准载板接口，并扣紧 CSI 连接器卡扣。[Wiki 指南](https://wiki.seeedstudio.com/how_to_use_camera_imx219/)"
   },
   "url": "https://wiki.seeedstudio.com/Jetson_FAQ/#q21-how-to-use-the-imx219-camera-on-nvidia-jetson-devices"
  },
  {
   "id": "wiki-faq-q2",
   "cat": "system",
   "src": "wiki",
   "q": {
    "en": "Q2: The remaining space in the eMMC in the received reComputer is only about 2GB, how to solve the problem of insufficient space?",
    "zh": "Q2：收到的 reComputer 中 eMMC 剩余空间只有约 2GB，空间不足如何解决？"
   },
   "a": {
    "en": "Choose the workaround that fits your workflow: redeploy the system to external storage or free space using one of the other documented options. The remaining eMMC space is limited on some preloaded images. [Wiki guide](https://wiki.seeedstudio.com/solution_of_insufficient_space/)",
    "zh": "选择适合你工作流程的替代方案：将系统重新部署到外部存储，或按文档中的其他选项释放空间。部分预装镜像的 eMMC 剩余空间有限。[Wiki 指南](https://wiki.seeedstudio.com/solution_of_insufficient_space/)"
   },
   "url": "https://wiki.seeedstudio.com/Jetson_FAQ/#q2-the-remaining-space-in-the-emmc-in-the-received-recomputer-is-only-about-2gb-how-to-solve-the-problem-of-insufficient-space"
  },
  {
   "id": "wiki-faq-q5",
   "cat": "system",
   "src": "wiki",
   "q": {
    "en": "Q5: How to get the system log of reComputer J30/J40?",
    "zh": "Q5：如何获取 reComputer J30/J40 的系统日志？"
   },
   "a": {
    "en": "Connect a serial debugging tool to the reComputer J30/J40 serial port and capture the boot log using the documented pin and baud-rate setup. [Wiki guide](https://wiki.seeedstudio.com/get_the_system_log_of_recomputer_j30_and_j40/)",
    "zh": "将串口调试工具连接到 reComputer J30/J40 的串口，并按照文档中的引脚定义与波特率设置采集启动日志。[Wiki 指南](https://wiki.seeedstudio.com/get_the_system_log_of_recomputer_j30_and_j40/)"
   },
   "url": "https://wiki.seeedstudio.com/Jetson_FAQ/#q5-how-to-get-the-system-log-of-recomputer-j30j40"
  },
  {
   "id": "wiki-faq-q8",
   "cat": "system",
   "src": "wiki",
   "q": {
    "en": "Q8: My system crashed/unable to boot/black screen/lost peripheral drivers after I execute \"sudo apt-get update && sudo apt-get upgrade\" commands.",
    "zh": "Q8：执行 \"sudo apt-get update && sudo apt-get upgrade\" 后系统崩溃/无法启动/黑屏/外设驱动丢失。"
   },
   "a": {
    "en": "Do not run `apt upgrade` on custom or third-party carrier boards. It can replace Seeed kernel and driver packages, causing boot failures or missing peripherals; re-flash JetPack to recover.",
    "zh": "不要在定制或第三方载板上运行 `apt upgrade`。它可能替换 Seeed 内核与驱动包，导致启动失败或外设丢失；请重新刷写 JetPack 恢复。"
   },
   "url": "https://wiki.seeedstudio.com/Jetson_FAQ/#q8-my-system-crashedunable-to-bootblack-screenlost-peripheral-drivers-after-i-execute-sudo-apt-get-update--sudo-apt-get-upgrade-commands"
  },
  {
   "id": "wiki-faq-q9",
   "cat": "system",
   "src": "wiki",
   "q": {
    "en": "Q9: How can I upgrade software packages if you told me that I cannot execute apt upgrade? Will there be security risks if I don't upgrade the software?",
    "zh": "Q9：如果被告知不能执行 apt upgrade，我该如何升级软件包？不升级会不会有安全风险？"
   },
   "a": {
    "en": "Do not run `sudo apt upgrade` or `sudo apt full-upgrade` on Seeed Jetson images. Install only required application packages individually or build from source; update kernel, bootloader, and board drivers with a full Seeed BSP or JetPack image. [Wiki guide](https://wiki.seeedstudio.com/upgrade_software_packages_for_jetson/)",
    "zh": "不要在 Seeed Jetson 镜像上运行 `sudo apt upgrade` 或 `sudo apt full-upgrade`。仅按需单独安装应用软件包或从源码构建；内核、bootloader 和板级驱动请通过完整 Seeed BSP 或 JetPack 镜像更新。[Wiki 指南](https://wiki.seeedstudio.com/upgrade_software_packages_for_jetson/)"
   },
   "url": "https://wiki.seeedstudio.com/Jetson_FAQ/#q9-how-can-i-upgrade-software-packages-if-you-told-me-that-i-cannot-execute-apt-upgrade-will-there-be-security-risks-if-i-dont-upgrade-the-software"
  },
  {
   "id": "wiki-faq-q14",
   "cat": "system",
   "src": "wiki",
   "q": {
    "en": "Q15: Why can’t the apt upgrade command be executed on reComputer/reServer?",
    "zh": "Q15：为什么 reComputer/reServer 上无法执行 apt upgrade 命令？"
   },
   "a": {
    "en": "reComputer/reServer kernels and drivers are customized, so `apt upgrade` can replace them with NVIDIA stock packages and break compatibility. Lock critical packages with `sudo apt-mark hold nvidia-l4t-core`, and avoid running apt upgrade on third-party Jetson platforms.",
    "zh": "reComputer/reServer 的内核和驱动经过定制，`apt upgrade` 可能用 NVIDIA 原厂软件包替换它们并破坏兼容性。请用 `sudo apt-mark hold nvidia-l4t-core` 锁定关键软件包，并避免在第三方 Jetson 平台上运行 apt upgrade。"
   },
   "url": "https://wiki.seeedstudio.com/Jetson_FAQ/#q15-why-cant-the-apt-upgrade-command-be-executed-on-recomputerreserver"
  },
  {
   "id": "wiki-faq-q16",
   "cat": "system",
   "src": "wiki",
   "q": {
    "en": "Q17：How can I mount an external hard drive formatted with exFAT on Jetson (JetPack 6)?",
    "zh": "Q17：如何在 Jetson（JetPack 6）上挂载 exFAT 格式的外部硬盘？"
   },
   "a": {
    "en": "Install the build dependencies, compile and install the `exfat` driver from source, then mount the partition with `sudo mount.exfat /dev/sdX /mnt/point`. Use `lsblk` first to confirm the external drive's device name.",
    "zh": "安装构建依赖，从源码编译并安装 `exfat` 驱动，然后使用 `sudo mount.exfat /dev/sdX /mnt/point` 挂载分区。先用 `lsblk` 确认外接硬盘的设备名。"
   },
   "url": "https://wiki.seeedstudio.com/Jetson_FAQ/#q17how-can-i-mount-an-external-hard-drive-formatted-with-exfat-on-jetson-jetpack-6"
  },
  {
   "id": "wiki-faq-q21",
   "cat": "jetpack",
   "src": "wiki",
   "q": {
    "en": "Q22: What changes does JetPack 7.2 bring to Jetson AGX Orin inference performance?",
    "zh": "Q22：JetPack 7.2 对 Jetson AGX Orin 推理性能有哪些改变？"
   },
   "a": {
    "en": "JetPack 7.2 brings a newer Jetson Linux base, Ubuntu 24.04, CUDA 13, updated AI runtimes, and memory/agentic-AI improvements. Seeed's guide compares AGX Orin inference with JetPack 6.2 and covers the upgrade path. [Wiki guide](https://wiki.seeedstudio.com/jetpack72_deep_dive/)",
    "zh": "JetPack 7.2 带来更新的 Jetson Linux 基础、Ubuntu 24.04、CUDA 13、更新的 AI 运行时以及内存/Agentic AI 改进。Seeed 的指南对比了 AGX Orin 在 JetPack 6.2 与 7.2 下的推理表现，并介绍升级路径。[Wiki 指南](https://wiki.seeedstudio.com/jetpack72_deep_dive/)"
   },
   "url": "https://wiki.seeedstudio.com/Jetson_FAQ/#q22-what-changes-does-jetpack-72-bring-to-jetson-agx-orin-inference-performance"
  },
  {
   "id": "wiki-faq-q22",
   "cat": "jetpack",
   "src": "wiki",
   "q": {
    "en": "Q23: How to restore Wi-Fi modules such as Intel AX210/AX200 or Realtek RTL8852BE after upgrading to JetPack 7.2?",
    "zh": "Q23：升级到 JetPack 7.2 后，如何恢复 Intel AX210/AX200 或 Realtek RTL8852BE 等 Wi-Fi 模块？"
   },
   "a": {
    "en": "After upgrading to JetPack 7.2, M.2 Wi-Fi modules may appear on PCIe without exposing a network interface. Restore the matching iwlwifi/iwlmvm or Realtek driver and firmware for Intel AX210/AX200 or RTL8852BE. [Wiki guide](https://wiki.seeedstudio.com/jetpack72_ax210_ax200_wifi_setup_guide/)",
    "zh": "升级到 JetPack 7.2 后，M.2 Wi-Fi 模块可能出现在 PCIe 上但不暴露网络接口。请为 Intel AX210/AX200 或 RTL8852BE 恢复对应的 iwlwifi/iwlmvm 或 Realtek 驱动与固件。[Wiki 指南](https://wiki.seeedstudio.com/jetpack72_ax210_ax200_wifi_setup_guide/)"
   },
   "url": "https://wiki.seeedstudio.com/Jetson_FAQ/#q23-how-to-restore-wi-fi-modules-such-as-intel-ax210ax200-or-realtek-rtl8852be-after-upgrading-to-jetpack-72"
  },
  {
   "id": "wiki-faq-q23",
   "cat": "jetpack",
   "src": "wiki",
   "q": {
    "en": "Q24: What AI models can I deploy on my Jetson device and how?",
    "zh": "Q24：我可以在 Jetson 设备上部署哪些 AI 模型？如何部署？"
   },
   "a": {
    "en": "Jetson devices can run LLMs, VLMs, generative models, embodied/VLA models, speech, and computer vision. Start with the reComputer AI Lab or `jetson-examples` one-command deployments, or use engines such as Ollama, llama.cpp, MLC, and TensorRT. [Wiki guide](https://wiki.seeedstudio.com/ai_robotics_deploy_ai_models_on_jetson/)",
    "zh": "Jetson 设备可运行 LLM、VLM、生成模型、具身/VLA 模型、语音及计算机视觉模型。可以从 reComputer AI Lab 或 `jetson-examples` 一键部署开始，也可使用 Ollama、llama.cpp、MLC、TensorRT 等引擎。[Wiki 指南](https://wiki.seeedstudio.com/ai_robotics_deploy_ai_models_on_jetson/)"
   },
   "url": "https://wiki.seeedstudio.com/Jetson_FAQ/#q24-what-ai-models-can-i-deploy-on-my-jetson-device-and-how"
  },
  {
   "id": "wiki-faq-q10",
   "cat": "hardware",
   "src": "wiki",
   "q": {
    "en": "Q11: What modifications does Seeed make to NVIDIA's Jetson BSP.",
    "zh": "Q11：Seeed 对 NVIDIA Jetson BSP 做了哪些修改？"
   },
   "a": {
    "en": "Seeed BSPs are based on NVIDIA L4T 35.3.1, 35.5, 36.3, 36.4, and 36.4.3 with added board support and drivers for Seeed Jetson products. The guide lists the differences from NVIDIA's BSP for each version. [Wiki guide](https://wiki.seeedstudio.com/differences_of_l4t_between_seeed_and_nvidia/)",
    "zh": "Seeed BSP 基于 NVIDIA L4T 35.3.1、35.5、36.3、36.4 与 36.4.3，并为 Seeed Jetson 产品添加板级支持与驱动。指南列出了各版本与 NVIDIA BSP 的差异。[Wiki 指南](https://wiki.seeedstudio.com/differences_of_l4t_between_seeed_and_nvidia/)"
   },
   "url": "https://wiki.seeedstudio.com/Jetson_FAQ/#q11-what-modifications-does-seeed-make-to-nvidias-jetson-bsp"
  },
  {
   "id": "wiki-faq-q11",
   "cat": "hardware",
   "src": "wiki",
   "q": {
    "en": "Q12: How to enable the SPI interface on Jetson-nano?",
    "zh": "Q12：如何在 Jetson Nano 上启用 SPI 接口？"
   },
   "a": {
    "en": "Jetson Nano has two SPI interfaces multiplexed with GPIOs, disabled by default. Since `jetson-io.py` does not apply on Nano, enable SPI in the BSP configuration before flashing the image. [Wiki guide](https://wiki.seeedstudio.com/enable_spi_interface_on_jetsonnano/)",
    "zh": "Jetson Nano 有两个与 GPIO 复用的 SPI 接口，默认禁用。由于 `jetson-io.py` 不适用于 Nano，请在刷写镜像前于 BSP 配置中启用 SPI。[Wiki 指南](https://wiki.seeedstudio.com/enable_spi_interface_on_jetsonnano/)"
   },
   "url": "https://wiki.seeedstudio.com/Jetson_FAQ/#q12-how-to-enable-the-spi-interface-on-jetson-nano"
  },
  {
   "id": "wiki-faq-q13",
   "cat": "hardware",
   "src": "wiki",
   "q": {
    "en": "Q14: How to Build the Source Code Project for Seeed's Jetson BSP?",
    "zh": "Q14：如何构建 Seeed Jetson BSP 的源码工程？"
   },
   "a": {
    "en": "Get Seeed's Jetson BSP source, assemble the complete source package on an Ubuntu 20.04/22.04 host, then build and flash it to the device. The guide uses L4T 36.4.3; substitute your target version. [Wiki guide](https://wiki.seeedstudio.com/how_to_build_the_source_code_project_for_seeed_jetson_bsp/)",
    "zh": "获取 Seeed Jetson BSP 源码，在 Ubuntu 20.04/22.04 主机上解压完整源码包，然后构建并刷写到设备。指南使用 L4T 36.4.3，请替换为目标版本。[Wiki 指南](https://wiki.seeedstudio.com/how_to_build_the_source_code_project_for_seeed_jetson_bsp/)"
   },
   "url": "https://wiki.seeedstudio.com/Jetson_FAQ/#q14-how-to-build-the-source-code-project-for-seeeds-jetson-bsp"
  },
  {
   "id": "wiki-faq-q15",
   "cat": "hardware",
   "src": "wiki",
   "q": {
    "en": "Q16: If the reComputer/reServer does not have the required .ko driver module, how can I compile a usable driver?",
    "zh": "Q16：如果 reComputer/reServer 缺少所需的 .ko 驱动模块，如何编译可用驱动？"
   },
   "a": {
    "en": "If a required `.ko` module is missing, compile it against the matching BSP and kernel and load it on the device. For camera drivers, build against the matching Linux_for_Tegra BSP rather than compiling standalone on-device. [Wiki guide](https://wiki.seeedstudio.com/how_to_build_the_ko_module_for_seeed_jetson/)",
    "zh": "若缺少所需的 `.ko` 模块，请针对匹配的 BSP 与内核进行编译，然后在设备上加载。相机驱动应针对匹配的 Linux_for_Tegra BSP 构建，而不是在设备上单独编译。[Wiki 指南](https://wiki.seeedstudio.com/how_to_build_the_ko_module_for_seeed_jetson/)"
   },
   "url": "https://wiki.seeedstudio.com/Jetson_FAQ/#q16-if-the-recomputerreserver-does-not-have-the-required-ko-driver-module-how-can-i-compile-a-usable-driver"
  },
  {
   "id": "wiki-faq-q18",
   "cat": "hardware",
   "src": "wiki",
   "q": {
    "en": "Q19：How to establish communication between Jetson and EtherCAT devices?",
    "zh": "Q19：如何在 Jetson 与 EtherCAT 设备之间建立通信？"
   },
   "a": {
    "en": "Jetson acts as the EtherCAT master over Ethernet with slave devices on the same network. The guide shows reComputer Robotics J401 as master with a MyActuator X4 slave, including setup and validation. [Wiki guide](https://wiki.seeedstudio.com/how_to_establish_the_ethercat_on_jetson/)",
    "zh": "Jetson 通过以太网作为 EtherCAT 主站，与同一网络中的从站设备通信。指南以 reComputer Robotics J401 为主站、MyActuator X4 为从站，包含配置与验证。[Wiki 指南](https://wiki.seeedstudio.com/how_to_establish_the_ethercat_on_jetson/)"
   },
   "url": "https://wiki.seeedstudio.com/Jetson_FAQ/#q19how-to-establish-communication-between-jetson-and-ethercat-devices"
  },
  {
   "id": "wiki-faq-q25",
   "cat": "hardware",
   "src": "wiki",
   "q": {
    "en": "Q26: Where can I find recent source changes to Seeed's Jetson BSP?",
    "zh": "Q26：在哪里可以找到 Seeed Jetson BSP 的近期源码变更？"
   },
   "a": {
    "en": "The Seeed Jetson BSP Changelog lists recent source changes with dates, affected boards, L4T versions, change types, and commit references. Filter by time period to browse older entries. [Wiki guide](https://wiki.seeedstudio.com/seeed_jetson_bsp_changelog/)",
    "zh": "Seeed Jetson BSP Changelog 列出了近期源码变更、日期、受影响板卡、L4T 版本、变更类型与 commit 引用。可按时间段筛选浏览更早记录。[Wiki 指南](https://wiki.seeedstudio.com/seeed_jetson_bsp_changelog/)"
   },
   "url": "https://wiki.seeedstudio.com/Jetson_FAQ/#q26-where-can-i-find-recent-source-changes-to-seeeds-jetson-bsp"
  }
 ]
}
