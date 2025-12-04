cmake_minimum_required(VERSION 3.20)
include(FetchContent)

set(FETCHCONTENT_UPDATES_DISCONNECTED ON)

project(labs LANGUAGES C CXX)

if(MSVC)
	target_compile_options(${PROJECT_NAME} PRIVATE /wd4201)
	target_compile_definitions(${PROJECT_NAME} PRIVATE -D_USE_MATH_DEFINES)
endif()

find_package(Vulkan REQUIRED)

FetchContent_Declare(
	lodepng
	GIT_REPOSITORY https://github.com/lvandeve/lodepng
)

FetchContent_MakeAvailable(lodepng)


add_subdirectory(lab_1)
add_subdirectory(lab_2)
add_subdirectory(lab_3)
add_subdirectory(lab_4)
