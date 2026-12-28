# yamma-hl-cli

Command line interface (CLI) for the [Yamma](https://github.com/glacode/yamma) unifier and for working with [Metamath](https://us.metamath.org/) (.mm) and Metamath proof (.mmp) files.

***Y***amma's _**a**_ ***M***eta***m***ath proof ***a***ssistant for Visual Studio Code.

This package allows it's unifier functionality to the accessed from the command line.

It has been developed alongside [yamma-hl-api](https://github.com/Antony74/yamma-hl-api), which provides a high API for Yamma, so that this CLI is a thin layer over that.

## Install

Requires NodeJS - https://nodejs.org

With NodeJS installed, the command to install yamma-hl-cli is

```shell
npm install --global yamma-hl-cli
```

## Obtaining Metamath (.mm) files

These can be found in the Metamath repository - https://github.com/metamath/set.mm

[demo0.mm](https://github.com/metamath/set.mm/blob/develop/demo0.mm) is a nice simple example of a .mm file and, since the aim is to use the CLI here, it can be obtained with the following curl command

```shell
{{{curlDemo0}}}
```

[set.mm](https://github.com/metamath/set.mm/blob/develop/set.mm) is the most commonly used and largest .mm file - 49MB at the time of writing - and can be obtained with the following curl command

```shell
{{{curlSetMm}}}
```

## Usage

```
{{{helpMain}}}
```

As we can see from from the --help text, the `yamma` command has five sub-commands. These are documented below.

### yamma get

```
{{{helpGet}}}
```

### yamma unify

```
{{{helpUnify}}}
```

### yamma compress

```
{{{helpCompress}}}
```

### yamma decompress

```
{{{helpDecompress}}}
```

### yamma truncate

```
{{{helpTruncate}}}
```
